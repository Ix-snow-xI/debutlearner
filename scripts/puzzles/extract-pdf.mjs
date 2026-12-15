#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { safeJsonParse, validatePack, validatePuzzleCandidate } from './validate.mjs';

const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
const DEFAULT_DPI = 200;
const MAX_RETRIES = 2;
const MAX_PAGES = 2500;
const GEMINI_TIMEOUT_MS = 240_000;

function printUsage() {
  console.error(
    [
      'Usage: node scripts/puzzles/extract-pdf.mjs --pdf <file.pdf> --title <title> --puzzles <pages> --answers <pages> --out <pack.json> [options]',
      '',
      'Required:',
      '  --pdf <path>       Input PDF file path',
      '  --puzzles <pages>  Puzzle page range (e.g. "1-12" or "1,3,5-8")',
      '  --answers <pages>  Answer-key page range (e.g. "13-16")',
      '  --out <path>       Output JSON file path (flagged written to <out>.flagged.json)',
      '',
      'Optional:',
      '  --title <string>   Pack title (defaults to PDF basename)',
      '  --id <string>      Pack ID slug (defaults to slugified title)',
      '  --author <string>  Pack author',
      `  --model <string>   Gemini model (default: ${DEFAULT_MODEL})`,
      `  --dpi <number>     Render DPI for pdftoppm (default: ${DEFAULT_DPI})`,
      '  -h, --help         Show this help',
    ].join('\n'),
  );
}

function slugify(value) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64) || 'puzzle-pack'
  );
}

function parseArgs(argv) {
  const opts = {
    dpi: DEFAULT_DPI,
    model: DEFAULT_MODEL,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--') continue;
    if (arg === '-h' || arg === '--help') {
      opts.help = true;
      return opts;
    }
    if (!arg.startsWith('--')) {
      throw new Error(`Unexpected positional argument: ${arg}`);
    }

    const key = arg.slice(2);
    const val = argv[i + 1];
    if (val === undefined || val.startsWith('--')) {
      throw new Error(`Missing value for --${key}`);
    }
    i++;

    switch (key) {
      case 'pdf':
        opts.pdf = val;
        break;
      case 'title':
        opts.title = val;
        break;
      case 'puzzles':
        opts.puzzles = val;
        break;
      case 'answers':
        opts.answers = val;
        break;
      case 'out':
        opts.out = val;
        break;
      case 'id':
        opts.id = val;
        break;
      case 'author':
        opts.author = val;
        break;
      case 'model':
        opts.model = val;
        break;
      case 'dpi': {
        const parsed = Number.parseInt(val, 10);
        if (!Number.isInteger(parsed) || parsed < 72 || parsed > 600) {
          throw new Error(`Invalid --dpi "${val}". Expected integer between 72 and 600.`);
        }
        opts.dpi = parsed;
        break;
      }
      default:
        throw new Error(`Unknown option: --${key}`);
    }
  }

  return opts;
}

function parsePageRange(spec, label) {
  if (!spec || typeof spec !== 'string') {
    throw new Error(`Missing ${label} page range.`);
  }
  const pages = new Set();
  for (const part of spec.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const match = /^(\d+)(?:-(\d+))?$/.exec(trimmed);
    if (!match) {
      throw new Error(`Invalid ${label} page specification "${trimmed}".`);
    }
    const start = Number.parseInt(match[1], 10);
    const end = match[2] ? Number.parseInt(match[2], 10) : start;
    if (start < 1 || end < start) {
      throw new Error(`Invalid ${label} page range "${trimmed}".`);
    }
    for (let p = start; p <= end; p++) {
      pages.add(p);
      if (pages.size > MAX_PAGES) {
        throw new Error(`${label} exceeds maximum page limit (${MAX_PAGES}).`);
      }
    }
  }
  if (pages.size === 0) {
    throw new Error(`No valid pages parsed for ${label}.`);
  }
  return [...pages].sort((a, b) => a - b);
}

function runPoppler(cmd, args) {
  try {
    return execFileSync(cmd, args, {
      encoding: 'utf8',
      maxBuffer: 20 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'ENOENT') {
      throw new Error(`Required tool "${cmd}" not found in PATH. Install poppler (pdftoppm/pdftotext).`);
    }
    const stderr =
      err && typeof err === 'object' && 'stderr' in err && err.stderr
        ? String(err.stderr).trim()
        : '';
    throw new Error(`${cmd} failed: ${stderr || (err instanceof Error ? err.message : String(err))}`);
  }
}

function renderPagesToPng(pdfPath, pages, outDir, prefix, dpi) {
  const rendered = [];
  for (const page of pages) {
    const outPrefix = path.join(outDir, `${prefix}-p${page}`);
    runPoppler('pdftoppm', ['-png', '-r', String(dpi), '-f', String(page), '-l', String(page), pdfPath, outPrefix]);
    const files = fs
      .readdirSync(outDir)
      .filter((name) => name.startsWith(`${prefix}-p${page}-`) && name.endsWith('.png'))
      .sort();
    if (files.length === 0) {
      throw new Error(`pdftoppm produced no PNG for page ${page}.`);
    }
    rendered.push({ page, filePath: path.join(outDir, files[0]) });
  }
  return rendered;
}

function extractAnswerText(pdfPath, pages) {
  const chunks = [];
  for (const page of pages) {
    const text = runPoppler('pdftotext', ['-f', String(page), '-l', String(page), pdfPath, '-']).trim();
    if (text.length > 0) {
      chunks.push(`=== Page ${page} ===\n${text}`);
    }
  }
  return chunks.join('\n\n');
}

function imagePart(filePath) {
  const data = fs.readFileSync(filePath).toString('base64');
  return { inline_data: { mime_type: 'image/png', data } };
}

async function callGeminiStructured({ apiKey, model, parts, responseSchema, systemInstruction }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const body = {
    contents: [{ role: 'user', parts }],
    generationConfig: {
      response_mime_type: 'application/json',
      response_schema: responseSchema,
      temperature: 0.1,
    },
  };
  if (systemInstruction) {
    body.system_instruction = { parts: [{ text: systemInstruction }] };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
  });

  const rawBody = await res.text();
  if (!res.ok) {
    throw new Error(`Gemini API HTTP ${res.status}: ${rawBody.slice(0, 500)}`);
  }

  const envelope = safeJsonParse(rawBody);
  const candidate = envelope?.candidates?.[0];
  const jsonText = candidate?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
  if (!jsonText.trim()) {
    const reason = candidate?.finishReason ?? 'EMPTY_RESPONSE';
    throw new Error(`Gemini returned empty structured output (${reason}).`);
  }
  return safeJsonParse(jsonText);
}

const ANSWERS_SCHEMA = {
  type: 'OBJECT',
  properties: {
    answers: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          number: { type: 'INTEGER' },
          sanMoves: { type: 'ARRAY', items: { type: 'STRING' } },
          chapter: { type: 'STRING' },
          explanation: { type: 'STRING' },
          themes: { type: 'ARRAY', items: { type: 'STRING' } },
        },
        required: ['number', 'sanMoves'],
      },
    },
  },
  required: ['answers'],
};

const DIAGRAM_PAGE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    puzzles: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          number: { type: 'INTEGER' },
          fen: { type: 'STRING' },
          prompt: { type: 'STRING' },
          chapter: { type: 'STRING' },
        },
        required: ['number', 'fen'],
      },
    },
  },
  required: ['puzzles'],
};

const RETRY_PUZZLE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    fen: { type: 'STRING' },
    prompt: { type: 'STRING' },
    sanMoves: { type: 'ARRAY', items: { type: 'STRING' } },
  },
  required: ['fen', 'sanMoves'],
};

async function parseAnswers({ apiKey, model, pdfPath, answerPages, tmpDir, dpi }) {
  const systemInstruction =
    'Extract chess puzzle solutions accurately. For each puzzle number, return standard SAN moves in order (no move numbers like "1." or "..."). Preserve castling (O-O, O-O-O), captures (x), checks (+), and promotions (=Q).';
  const selectableText = extractAnswerText(pdfPath, answerPages);
  const byNumber = new Map();

  const recordEntries = (entries) => {
    for (const item of entries ?? []) {
      if (!Number.isInteger(item?.number) || item.number < 1) continue;
      if (!Array.isArray(item.sanMoves) || item.sanMoves.length === 0) continue;
      if (!byNumber.has(item.number)) {
        byNumber.set(item.number, {
          number: item.number,
          sanMoves: item.sanMoves.map((m) => String(m).trim()).filter(Boolean),
          chapter: typeof item.chapter === 'string' && item.chapter.trim() ? item.chapter.trim() : undefined,
          explanation:
            typeof item.explanation === 'string' && item.explanation.trim()
              ? item.explanation.trim()
              : undefined,
          themes: Array.isArray(item.themes)
            ? item.themes.map((t) => String(t).trim()).filter(Boolean)
            : undefined,
        });
      }
    }
  };

  if (selectableText.length >= 20) {
    const result = await callGeminiStructured({
      apiKey,
      model,
      systemInstruction,
      responseSchema: ANSWERS_SCHEMA,
      parts: [
        {
          text: `Parse all puzzle answers from the following chess book answer-key text:\n\n${selectableText}`,
        },
      ],
    });
    recordEntries(result.answers);
    return byNumber;
  }

  // Fallback for scanned answer pages without selectable text.
  const rendered = renderPagesToPng(pdfPath, answerPages, tmpDir, 'answers', dpi);
  for (const { page, filePath } of rendered) {
    const result = await callGeminiStructured({
      apiKey,
      model,
      systemInstruction,
      responseSchema: ANSWERS_SCHEMA,
      parts: [
        { text: `Parse all chess puzzle answer keys shown on page ${page}.` },
        imagePart(filePath),
      ],
    });
    recordEntries(result.answers);
  }
  return byNumber;
}

async function extractDiagramsFromPage({ apiKey, model, page, filePath }) {
  const systemInstruction = [
    'You are a precise chess diagram OCR assistant.',
    'For every chess diagram on the page, extract its puzzle number, full 6-field FEN, prompt (e.g. "White to move. Mate in 2."), and chapter heading if shown.',
    'Verify all 8 ranks (8 down to 1) and 8 files (a to h) carefully. Use "-" for castling unless explicitly clear, "-" for en passant unless indicated, and "0 1" for clocks.',
    'Ensure the FEN active color ("w" or "b") matches the diagram caption or prompt ("White to move" -> w, "Black to move" -> b).',
  ].join(' ');

  const result = await callGeminiStructured({
    apiKey,
    model,
    systemInstruction,
    responseSchema: DIAGRAM_PAGE_SCHEMA,
    parts: [
      { text: `Extract all chess puzzle diagrams from PDF page ${page}.` },
      imagePart(filePath),
    ],
  });

  return (result.puzzles ?? [])
    .filter((p) => Number.isInteger(p?.number) && p.number > 0 && typeof p?.fen === 'string')
    .map((p) => ({
      number: p.number,
      fen: p.fen.trim(),
      prompt: typeof p.prompt === 'string' && p.prompt.trim() ? p.prompt.trim() : undefined,
      chapter: typeof p.chapter === 'string' && p.chapter.trim() ? p.chapter.trim() : undefined,
      pageRef: `p.${page}`,
      pngPath: filePath,
    }));
}

async function retryPuzzleFix({ apiKey, model, candidate, errorReason, answerSanMoves, pngPath }) {
  const systemInstruction = [
    'You are fixing a chess puzzle extraction that failed chess.js legality validation.',
    'Inspect the diagram image again carefully, compare against the validation error and answer key SAN moves, and output the corrected FEN, prompt, and SAN move sequence.',
    'Ensure all piece placements, side-to-move ("w" or "b"), and SAN moves are 100% legal in standard chess.',
  ].join(' ');

  const promptText = [
    `Puzzle #${candidate.number} (${candidate.pageRef ?? 'unknown page'}) failed validation:`,
    `Error: ${errorReason}`,
    `Current FEN: ${candidate.fen}`,
    `Current prompt: ${candidate.prompt ?? '(none)'}`,
    `Current SAN moves: ${JSON.stringify(candidate.moves.map((m) => m.san))}`,
    `Original answer-key SAN moves: ${JSON.stringify(answerSanMoves)}`,
    'Re-read the diagram on the attached page image and fix the FEN, side-to-move, prompt, or SAN move typos.',
  ].join('\n');

  return callGeminiStructured({
    apiKey,
    model,
    systemInstruction,
    responseSchema: RETRY_PUZZLE_SCHEMA,
    parts: [{ text: promptText }, imagePart(pngPath)],
  });
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
    printUsage();
    process.exit(1);
  }

  if (opts.help) {
    printUsage();
    process.exit(0);
  }

  if (!opts.pdf || !opts.puzzles || !opts.answers || !opts.out) {
    console.error('Error: --pdf, --puzzles, --answers, and --out are required.');
    printUsage();
    process.exit(1);
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    console.error('Error: GEMINI_API_KEY environment variable is not set.');
    process.exit(1);
  }

  const pdfPath = path.resolve(process.cwd(), opts.pdf);
  if (!fs.existsSync(pdfPath) || !fs.statSync(pdfPath).isFile()) {
    console.error(`Error: PDF file not found: ${opts.pdf}`);
    process.exit(1);
  }

  const puzzlePages = parsePageRange(opts.puzzles, '--puzzles');
  const answerPages = parsePageRange(opts.answers, '--answers');
  const title = opts.title?.trim() || path.basename(pdfPath, path.extname(pdfPath));
  const packId = opts.id?.trim() || slugify(title);
  const outPath = path.resolve(process.cwd(), opts.out);
  const flaggedPath = `${outPath}.flagged.json`;

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'chess-extract-'));

  try {
    console.log(`Rendering ${puzzlePages.length} puzzle page(s) from ${opts.pdf}...`);
    const renderedPuzzlePages = renderPagesToPng(pdfPath, puzzlePages, tmpDir, 'puzzle', opts.dpi);

    console.log(`Extracting answer keys from ${answerPages.length} page(s)...`);
    const answersByNumber = await parseAnswers({
      apiKey,
      model: opts.model,
      pdfPath,
      answerPages,
      tmpDir,
      dpi: opts.dpi,
    });
    console.log(`Parsed ${answersByNumber.size} answer key(s).`);

    const diagrams = [];
    for (const { page, filePath } of renderedPuzzlePages) {
      console.log(`Reading diagrams from page ${page}...`);
      const pagePuzzles = await extractDiagramsFromPage({
        apiKey,
        model: opts.model,
        page,
        filePath,
      });
      diagrams.push(...pagePuzzles);
    }
    console.log(`Extracted ${diagrams.length} diagram(s). Running chess.js self-check...`);

    const verified = [];
    const flagged = [];

    for (const diag of diagrams) {
      const answer = answersByNumber.get(diag.number);
      if (!answer) {
        flagged.push({
          puzzleNumber: diag.number,
          pageRef: diag.pageRef,
          reason: `Missing answer key for puzzle #${diag.number}.`,
          raw: {
            number: diag.number,
            fen: diag.fen,
            prompt: diag.prompt,
            chapter: diag.chapter,
            pageRef: diag.pageRef,
          },
          attempts: 0,
        });
        continue;
      }

      const chapter = diag.chapter || answer.chapter;
      let candidate = {
        id: `${packId}-${diag.number}`,
        number: diag.number,
        ...(chapter ? { chapter } : {}),
        fen: diag.fen,
        ...(diag.prompt ? { prompt: diag.prompt } : {}),
        moves: answer.sanMoves.map((san) => ({ san })),
        ...(answer.explanation ? { explanation: answer.explanation } : {}),
        ...(answer.themes?.length ? { themes: answer.themes } : {}),
        pageRef: diag.pageRef,
      };

      let resolved = false;
      let lastReason = 'Unknown validation error';

      for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        const check = validatePuzzleCandidate(candidate, diag.number);
        if (check.ok) {
          verified.push(check.puzzle);
          resolved = true;
          break;
        }

        lastReason = check.error.reason;
        if (attempt < MAX_RETRIES) {
          console.warn(
            `Retry ${attempt + 1}/${MAX_RETRIES} for puzzle #${diag.number} (${lastReason})`,
          );
          try {
            const fix = await retryPuzzleFix({
              apiKey,
              model: opts.model,
              candidate,
              errorReason: lastReason,
              answerSanMoves: answer.sanMoves,
              pngPath: diag.pngPath,
            });
            const nextMoves = Array.isArray(fix.sanMoves)
              ? fix.sanMoves.map((s) => ({ san: String(s).trim() })).filter((m) => m.san.length > 0)
              : candidate.moves;
            candidate = {
              ...candidate,
              fen: typeof fix.fen === 'string' && fix.fen.trim() ? fix.fen.trim() : candidate.fen,
              ...(typeof fix.prompt === 'string' && fix.prompt.trim()
                ? { prompt: fix.prompt.trim() }
                : {}),
              moves: nextMoves.length > 0 ? nextMoves : candidate.moves,
            };
          } catch (retryErr) {
            lastReason = `${lastReason} (retry call failed: ${retryErr instanceof Error ? retryErr.message : String(retryErr)
              })`;
            break;
          }
        }
      }

      if (!resolved) {
        flagged.push({
          puzzleNumber: diag.number,
          pageRef: diag.pageRef,
          reason: lastReason,
          raw: candidate,
          attempts: MAX_RETRIES,
        });
      }
    }

    const chapters = [];
    const seenChapters = new Set();
    for (const p of verified) {
      if (p.chapter && !seenChapters.has(p.chapter)) {
        seenChapters.add(p.chapter);
        chapters.push(p.chapter);
      }
    }

    const pack = {
      version: 1,
      id: packId,
      title,
      ...(opts.author?.trim() ? { author: opts.author.trim() } : {}),
      ...(chapters.length > 0 ? { chapters } : {}),
      puzzles: verified,
    };

    if (verified.length > 0) {
      const finalCheck = validatePack(pack);
      if (!finalCheck.ok) {
        throw new Error(
          `Final pack validation unexpectedly failed: ${finalCheck.errors.map((e) => e.reason).join('; ')}`,
        );
      }
    } else {
      console.warn('Warning: 0 puzzles passed validation; output pack has an empty puzzles array.');
    }

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, `${JSON.stringify(pack, null, 2)}\n`, 'utf8');
    fs.writeFileSync(
      flaggedPath,
      `${JSON.stringify(
        {
          version: 1,
          title,
          sourcePdf: path.basename(pdfPath),
          totalVerified: verified.length,
          totalFlagged: flagged.length,
          flagged,
        },
        null,
        2,
      )}\n`,
      'utf8',
    );

    console.log(`Done. Verified: ${verified.length} -> ${outPath}`);
    console.log(`Flagged: ${flagged.length} -> ${flaggedPath}`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(`Fatal: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
