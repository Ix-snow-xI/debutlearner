import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Chess } from 'chess.js';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  Flame,
  Keyboard,
  Lightbulb,
  Loader2,
  Plus,
  Puzzle,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ChessBoard } from '../../components/ChessBoard';
import type { getRepertoireStats } from '../../core/chess/drillPlanner';
import { positionKey } from '../../core/chess/positionKey';
import { StockfishWorkerEngine } from '../../core/engine/stockfishWorker';
import { makePuzzleCardKey } from '../../core/puzzles/puzzlePack';
import {
  checkAlternateMoveWithEngine,
  evaluatePuzzleMove,
  type EngineAlternateResult,
} from '../../core/puzzles/puzzleSession';
import { createNewCard, isCardDue, previewFsrsIntervals } from '../../core/scheduler/fsrs';
import { playSound } from '../../core/sound';
import type {
  Arrow,
  CardRecord,
  PuzzleDifficulty,
  PuzzleRecord,
  PuzzleStatus,
  Repertoire,
  ReviewRating,
} from '../../core/validation/schemas';
import {
  db,
  deletePuzzlePack,
  importPuzzlePackJson,
  recordPuzzleOutcome,
} from '../../data/local/db';

type PuzzleViewMode = 'book' | 'due';
type StatusFilter = 'all' | PuzzleStatus;
type DifficultyFilter = 'all' | PuzzleDifficulty;

interface CheckingAlternateState {
  playedUci: string;
  playedSan: string;
  beforeFen: string;
  afterFen: string;
  lastMove: [string, string];
  plyIndex: number;
}

interface ValidAlternateState {
  playedUci: string;
  playedSan: string;
  afterFen: string;
  lastMove: [string, string];
  plyIndex: number;
  result: EngineAlternateResult;
}

interface PostSolveState {
  puzzle: PuzzleRecord;
  failed: boolean;
  durationMs: number;
  selectedRating: ReviewRating;
  committed: boolean;
  alternateResult?: { playedSan: string; fen: string; lastMove: [string, string] };
}

function applyUciMove(
  fen: string,
  uci: string,
): { fen: string; lastMove: [string, string] } | null {
  const normalized = uci.trim().toLowerCase();
  const from = normalized.slice(0, 2);
  const to = normalized.slice(2, 4);
  const promotion = normalized.slice(4, 5) || undefined;
  try {
    const chess = new Chess(fen);
    const mv = chess.move({ from, to, promotion });
    if (!mv) return null;
    return { fen: chess.fen(), lastMove: [mv.from, mv.to] };
  } catch {
    return null;
  }
}

function buildSolutionPositions(
  startFen: string,
  solutionUcis: string[],
): Array<{ fen: string; lastMove?: [string, string] }> {
  const positions: Array<{ fen: string; lastMove?: [string, string] }> = [{ fen: startFen }];
  let currentFen = startFen;
  for (const uci of solutionUcis) {
    const next = applyUciMove(currentFen, uci);
    if (!next) break;
    positions.push({ fen: next.fen, lastMove: next.lastMove });
    currentFen = next.fen;
  }
  return positions;
}

function buildMoveLabels(startFen: string, solutionSans: string[]): string[] {
  let moveNumber = 1;
  let turn: 'w' | 'b' = 'w';
  try {
    const chess = new Chess(startFen);
    moveNumber = chess.moveNumber();
    turn = chess.turn();
  } catch {
    // Fallback to default move 1 White.
  }

  return solutionSans.map((san, idx) => {
    const isWhite = turn === 'w';
    const label = isWhite
      ? `${moveNumber}. ${san}`
      : idx === 0
        ? `${moveNumber}... ${san}`
        : san;
    if (!isWhite) moveNumber += 1;
    turn = isWhite ? 'b' : 'w';
    return label;
  });
}

export interface PuzzlesViewProps {
  repertoires?: Repertoire[];
  statsByRepertoire?: Map<string, ReturnType<typeof getRepertoireStats>>;
  selectedRepertoireId?: string | null;
  onSelectRepertoire?: (repertoireId: string) => void;
  onDeleteRepertoire?: (repertoireId: string) => void;
  onOpenImport?: () => void;
  streak?: number;
  totalDue?: number;
  muted?: boolean;
  onToggleMute?: () => void;
  onOpenShortcuts?: () => void;
  isOnline?: boolean;
}

export function PuzzlesView({
  repertoires = [],
  statsByRepertoire,
  selectedRepertoireId = null,
  onSelectRepertoire,
  onDeleteRepertoire,
  onOpenImport,
  streak = 0,
  totalDue = 0,
  muted = false,
  onToggleMute,
  onOpenShortcuts,
  isOnline = true,
}: PuzzlesViewProps) {
  const rawPacks = useLiveQuery(() => db.puzzlePacks.toArray(), [], []);
  const packs = useMemo(
    () =>
      [...rawPacks].sort((a, b) => {
        if (a.source !== b.source) return a.source === 'bundled' ? -1 : 1;
        if (a.id === 'starter-tactics' && b.id !== 'starter-tactics') return -1;
        if (b.id === 'starter-tactics' && a.id !== 'starter-tactics') return 1;
        return a.createdAt.localeCompare(b.createdAt);
      }),
    [rawPacks],
  );
  const allPuzzles = useLiveQuery(() => db.puzzles.toArray(), [], []);
  const puzzleCards = useLiveQuery(
    () => db.cards.where('cardKind').equals('puzzle').toArray(),
    [],
    [],
  );

  const [selectedPackId, setSelectedPackId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<PuzzleViewMode>('book');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [banner, setBanner] = useState<{ kind: 'info' | 'error'; text: string } | null>(null);

  const [activePuzzleId, setActivePuzzleId] = useState<string | null>(null);
  const [plyIndex, setPlyIndex] = useState(0);
  const [failedAttempt, setFailedAttempt] = useState(false);
  const [hintShown, setHintShown] = useState(false);
  const [wrongMoveSan, setWrongMoveSan] = useState<string | null>(null);
  const [resetNonce, setResetNonce] = useState(0);
  const [checkingAlternate, setCheckingAlternate] = useState<CheckingAlternateState | null>(null);
  const [validAlternate, setValidAlternate] = useState<ValidAlternateState | null>(null);
  const [postSolve, setPostSolve] = useState<PostSolveState | null>(null);
  const [inspectPly, setInspectPly] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const engineRef = useRef<StockfishWorkerEngine | null>(null);
  const pendingPackIdRef = useRef<string | null>(null);
  const attemptGenRef = useRef(0);
  const puzzleStartedAtRef = useRef<number>(Date.now());
  const failureRecordedRef = useRef(false);
  const postSolveRef = useRef<PostSolveState | null>(null);
  postSolveRef.current = postSolve;

  useEffect(() => {
    return () => {
      attemptGenRef.current += 1;
      engineRef.current?.terminate();
      engineRef.current = null;
      const pending = postSolveRef.current;
      if (pending && !pending.committed && !pending.failed) {
        void recordPuzzleOutcome(pending.puzzle, {
          solvedCleanly: true,
          rating: pending.selectedRating,
          durationMs: pending.durationMs,
        });
      }
    };
  }, []);

  useEffect(() => {
    if (pendingPackIdRef.current) {
      if (packs.some((p) => p.id === pendingPackIdRef.current)) {
        pendingPackIdRef.current = null;
      } else {
        return;
      }
    }
    if (packs.length === 0) {
      if (selectedPackId !== null) setSelectedPackId(null);
      return;
    }
    if (!selectedPackId || !packs.some((p) => p.id === selectedPackId)) {
      setSelectedPackId(packs[0].id);
    }
  }, [packs, selectedPackId]);

  const selectedPack = packs.find((p) => p.id === selectedPackId) ?? null;

  const cardsByKey = useMemo(() => {
    const map = new Map<string, CardRecord>();
    for (const c of puzzleCards) map.set(c.cardKey, c);
    return map;
  }, [puzzleCards]);

  const packPuzzles = useMemo(() => {
    if (!selectedPackId) return [];
    return allPuzzles
      .filter((p) => p.packId === selectedPackId)
      .sort((a, b) => a.number - b.number);
  }, [allPuzzles, selectedPackId]);

  const chapters = useMemo(() => {
    const list = new Set<string>(selectedPack?.chapters ?? []);
    for (const p of packPuzzles) list.add(p.chapter);
    return Array.from(list);
  }, [selectedPack, packPuzzles]);

  const scopedPuzzles = useMemo(() => {
    return packPuzzles.filter((p) => {
      if (chapterFilter !== 'all' && p.chapter !== chapterFilter) return false;
      if (difficultyFilter !== 'all' && p.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [packPuzzles, chapterFilter, difficultyFilter]);

  const dueCountInPack = useMemo(() => {
    const now = new Date();
    let count = 0;
    for (const p of scopedPuzzles) {
      const card = cardsByKey.get(makePuzzleCardKey(p));
      if (card && isCardDue(card, now)) count += 1;
    }
    return count;
  }, [scopedPuzzles, cardsByKey]);

  const solvedCountInScope = useMemo(
    () => scopedPuzzles.filter((p) => p.status === 'solved').length,
    [scopedPuzzles],
  );

  const filteredPuzzles = useMemo(() => {
    const now = new Date();
    const statusFiltered =
      statusFilter === 'all'
        ? scopedPuzzles
        : scopedPuzzles.filter((p) => p.status === statusFilter);

    if (viewMode === 'book') return statusFiltered;

    return statusFiltered
      .filter((p) => {
        const card = cardsByKey.get(makePuzzleCardKey(p));
        return Boolean(card && isCardDue(card, now));
      })
      .sort((a, b) => {
        const dueA = cardsByKey.get(makePuzzleCardKey(a))?.due ?? '';
        const dueB = cardsByKey.get(makePuzzleCardKey(b))?.due ?? '';
        const byDue = dueA.localeCompare(dueB);
        return byDue !== 0 ? byDue : a.number - b.number;
      });
  }, [scopedPuzzles, statusFilter, viewMode, cardsByKey]);

  const flushPendingCleanSolve = useCallback(async () => {
    const pending = postSolveRef.current;
    if (!pending || pending.committed || pending.failed) return;
    postSolveRef.current = { ...pending, committed: true };
    await recordPuzzleOutcome(pending.puzzle, {
      solvedCleanly: true,
      rating: pending.selectedRating,
      durationMs: pending.durationMs,
    });
  }, []);

  const resetAttemptState = useCallback(() => {
    attemptGenRef.current += 1;
    setPlyIndex(0);
    setFailedAttempt(false);
    setHintShown(false);
    setWrongMoveSan(null);
    setCheckingAlternate(null);
    setValidAlternate(null);
    setPostSolve(null);
    setInspectPly(0);
    failureRecordedRef.current = false;
    puzzleStartedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (postSolve && activePuzzleId === postSolve.puzzle.id) return;
    if (filteredPuzzles.length === 0) {
      if (activePuzzleId !== null) setActivePuzzleId(null);
      return;
    }
    if (!activePuzzleId || !filteredPuzzles.some((p) => p.id === activePuzzleId)) {
      resetAttemptState();
      setActivePuzzleId(filteredPuzzles[0].id);
    }
  }, [filteredPuzzles, activePuzzleId, postSolve, resetAttemptState]);

  const activePuzzle = useMemo(() => {
    if (postSolve) return postSolve.puzzle;
    if (!activePuzzleId) return null;
    return packPuzzles.find((p) => p.id === activePuzzleId) ?? null;
  }, [postSolve, activePuzzleId, packPuzzles]);

  const solutionPositions = useMemo(() => {
    if (!activePuzzle) return [];
    return buildSolutionPositions(activePuzzle.fen, activePuzzle.solutionUcis);
  }, [activePuzzle]);

  const moveLabels = useMemo(() => {
    if (!activePuzzle) return [];
    return buildMoveLabels(activePuzzle.fen, activePuzzle.solutionSans);
  }, [activePuzzle]);

  const recordFailureOnce = useCallback((puzzle: PuzzleRecord) => {
    if (failureRecordedRef.current) return;
    failureRecordedRef.current = true;
    const durationMs = Date.now() - puzzleStartedAtRef.current;
    void recordPuzzleOutcome(puzzle, {
      solvedCleanly: false,
      rating: 1,
      durationMs,
    });
  }, []);

  const enterPostSolve = useCallback(
    (
      puzzle: PuzzleRecord,
      opts: {
        failed: boolean;
        committed: boolean;
        inspectAtPly: number;
        alternateResult?: PostSolveState['alternateResult'];
      },
    ) => {
      const durationMs = Date.now() - puzzleStartedAtRef.current;
      setCheckingAlternate(null);
      setValidAlternate(null);
      setHintShown(false);
      setWrongMoveSan(null);
      setInspectPly(opts.inspectAtPly);
      setPostSolve({
        puzzle,
        failed: opts.failed,
        durationMs,
        selectedRating: opts.failed ? 1 : 3,
        committed: opts.committed,
        alternateResult: opts.alternateResult,
      });
    },
    [],
  );

  // Opponent auto-reply (~250ms) on odd plies
  const isOpponentAutoReply = Boolean(
    activePuzzle &&
      !postSolve &&
      !checkingAlternate &&
      !validAlternate &&
      plyIndex % 2 === 1 &&
      plyIndex < activePuzzle.solutionUcis.length,
  );

  useEffect(() => {
    if (!isOpponentAutoReply || !activePuzzle) return;
    const puzzle = activePuzzle;
    const gen = attemptGenRef.current;
    const timer = window.setTimeout(() => {
      if (attemptGenRef.current !== gen) return;
      const nextPly = plyIndex + 1;
      if (nextPly >= puzzle.solutionUcis.length) {
        playSound('correct');
        enterPostSolve(puzzle, {
          failed: failedAttempt,
          committed: failureRecordedRef.current,
          inspectAtPly: puzzle.solutionUcis.length,
        });
      } else {
        setPlyIndex(nextPly);
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [
    isOpponentAutoReply,
    activePuzzle,
    plyIndex,
    failedAttempt,
    enterPostSolve,
  ]);

  const handleBoardMove = async (uci: string, san: string) => {
    if (
      !activePuzzle ||
      postSolve ||
      checkingAlternate ||
      validAlternate ||
      isOpponentAutoReply
    ) {
      return;
    }

    const currentPos = solutionPositions[plyIndex];
    if (!currentPos) return;

    const outcome = evaluatePuzzleMove(activePuzzle, plyIndex, uci);
    if (outcome === 'solved' || outcome === 'book-alternate-solved') {
      playSound('correct');
      const altPos =
        outcome === 'book-alternate-solved' ? applyUciMove(currentPos.fen, uci) : null;
      enterPostSolve(activePuzzle, {
        failed: failedAttempt,
        committed: failureRecordedRef.current,
        inspectAtPly: outcome === 'solved' ? activePuzzle.solutionUcis.length : plyIndex,
        alternateResult: altPos
          ? { playedSan: san, fen: altPos.fen, lastMove: altPos.lastMove }
          : undefined,
      });
      return;
    }

    if (outcome === 'advance') {
      playSound('correct');
      setHintShown(false);
      setWrongMoveSan(null);
      setPlyIndex(plyIndex + 1);
      return;
    }

    // Non-book move: lazily instantiate StockfishWorkerEngine to check alternate
    const nextPos = applyUciMove(currentPos.fen, uci);
    if (!nextPos) {
      setResetNonce((n) => n + 1);
      return;
    }

    const gen = attemptGenRef.current;
    setWrongMoveSan(null);
    setCheckingAlternate({
      playedUci: uci,
      playedSan: san,
      beforeFen: currentPos.fen,
      afterFen: nextPos.fen,
      lastMove: nextPos.lastMove,
      plyIndex,
    });

    try {
      if (!engineRef.current) {
        engineRef.current = new StockfishWorkerEngine();
      }
      const bookUci = activePuzzle.solutionUcis[plyIndex];
      const result = await checkAlternateMoveWithEngine(
        engineRef.current,
        currentPos.fen,
        bookUci,
        uci,
      );
      if (attemptGenRef.current !== gen) return;

      setCheckingAlternate(null);
      if (result.accepted) {
        playSound('correct');
        setValidAlternate({
          playedUci: uci,
          playedSan: san,
          afterFen: nextPos.fen,
          lastMove: nextPos.lastMove,
          plyIndex,
          result,
        });
      } else {
        playSound('wrong');
        setFailedAttempt(true);
        setWrongMoveSan(san);
        setResetNonce((n) => n + 1);
        recordFailureOnce(activePuzzle);
      }
    } catch {
      if (attemptGenRef.current !== gen) return;
      setCheckingAlternate(null);
      playSound('wrong');
      setFailedAttempt(true);
      setWrongMoveSan(san);
      setResetNonce((n) => n + 1);
      recordFailureOnce(activePuzzle);
    }
  };

  const handleCountAlternateAsSolved = () => {
    if (!activePuzzle || !validAlternate) return;
    enterPostSolve(activePuzzle, {
      failed: failedAttempt,
      committed: failureRecordedRef.current,
      inspectAtPly: validAlternate.plyIndex,
      alternateResult: {
        playedSan: validAlternate.playedSan,
        fen: validAlternate.afterFen,
        lastMove: validAlternate.lastMove,
      },
    });
  };

  const handleHint = () => {
    if (!activePuzzle || postSolve || checkingAlternate || validAlternate || isOpponentAutoReply) {
      return;
    }
    setFailedAttempt(true);
    setHintShown(true);
    setWrongMoveSan(null);
    recordFailureOnce(activePuzzle);
  };

  const handleShowSolution = () => {
    if (!activePuzzle || postSolve || checkingAlternate || validAlternate) return;
    setFailedAttempt(true);
    recordFailureOnce(activePuzzle);
    enterPostSolve(activePuzzle, {
      failed: true,
      committed: true,
      inspectAtPly: activePuzzle.solutionUcis.length,
    });
  };

  const handleNextPuzzle = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await flushPendingCleanSolve();
      const currentId = activePuzzle?.id ?? activePuzzleId;
      const idx = filteredPuzzles.findIndex((p) => p.id === currentId);
      const next =
        idx >= 0 && idx + 1 < filteredPuzzles.length
          ? filteredPuzzles[idx + 1]
          : filteredPuzzles.find((p) => p.id !== currentId) ?? filteredPuzzles[0] ?? null;

      resetAttemptState();
      setActivePuzzleId(next?.id ?? null);
    } finally {
      setSubmitting(false);
    }
  }, [submitting, flushPendingCleanSolve, activePuzzle, activePuzzleId, filteredPuzzles, resetAttemptState]);

  // Keyboard shortcuts: Enter advances post-solve; H triggers Hint, Space triggers Show Solution
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (postSolve) {
        if (e.key === 'Enter') {
          e.preventDefault();
          void handleNextPuzzle();
        }
        return;
      }
      if (!activePuzzle || checkingAlternate || validAlternate) return;
      if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        handleHint();
      } else if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        handleShowSolution();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [postSolve, activePuzzle, checkingAlternate, validAlternate, handleNextPuzzle]);

  const handleImportPack = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await flushPendingCleanSolve();
      const text = await file.text();
      const result = await importPuzzlePackJson(text, 'imported');
      pendingPackIdRef.current = result.pack.id;
      setSelectedPackId(result.pack.id);
      setChapterFilter('all');
      setDifficultyFilter('all');
      setStatusFilter('all');
      resetAttemptState();
      setActivePuzzleId(null);
      setBanner({
        kind: 'info',
        text: `Imported "${result.pack.title}" (${result.puzzleCount} puzzles).`,
      });
    } catch (err) {
      setBanner({
        kind: 'error',
        text: err instanceof Error ? `Import failed: ${err.message}` : 'Import failed.',
      });
    } finally {
      e.target.value = '';
    }
  };

  const handleDeletePack = async () => {
    if (!selectedPack) return;
    const title = selectedPack.title;
    const id = selectedPack.id;
    pendingPackIdRef.current = null;
    await flushPendingCleanSolve();
    resetAttemptState();
    setActivePuzzleId(null);
    await deletePuzzlePack(id);
    setChapterFilter('all');
    setDifficultyFilter('all');
    setStatusFilter('all');
    setBanner({ kind: 'info', text: `Deleted pack "${title}".` });
  };

  const handleSelectMode = async (nextMode: PuzzleViewMode) => {
    if (nextMode === viewMode) return;
    await flushPendingCleanSolve();
    resetAttemptState();
    setActivePuzzleId(null);
    setViewMode(nextMode);
  };

  const handleSelectChapter = async (nextChapter: string) => {
    await flushPendingCleanSolve();
    resetAttemptState();
    setActivePuzzleId(null);
    setChapterFilter(nextChapter);
  };

  const handleSelectDifficulty = async (nextDifficulty: DifficultyFilter) => {
    await flushPendingCleanSolve();
    resetAttemptState();
    setActivePuzzleId(null);
    setDifficultyFilter(nextDifficulty);
  };

  const handleSelectStatus = async (nextStatus: StatusFilter) => {
    await flushPendingCleanSolve();
    resetAttemptState();
    setActivePuzzleId(null);
    setStatusFilter(nextStatus);
  };

  const handleSelectPack = async (packId: string) => {
    pendingPackIdRef.current = null;
    await flushPendingCleanSolve();
    resetAttemptState();
    setActivePuzzleId(null);
    setChapterFilter('all');
    setDifficultyFilter('all');
    setStatusFilter('all');
    setSelectedPackId(packId);
  };

  const boardView = useMemo(() => {
    if (!activePuzzle) {
      return { fen: '', lastMove: undefined as [string, string] | undefined, arrows: [] as Arrow[], interactive: false };
    }

    if (checkingAlternate) {
      return {
        fen: checkingAlternate.afterFen,
        lastMove: checkingAlternate.lastMove,
        arrows: [] as Arrow[],
        interactive: false,
      };
    }

    if (validAlternate) {
      return {
        fen: validAlternate.afterFen,
        lastMove: validAlternate.lastMove,
        arrows: [] as Arrow[],
        interactive: false,
      };
    }

    if (postSolve) {
      if (postSolve.alternateResult && inspectPly === -1) {
        return {
          fen: postSolve.alternateResult.fen,
          lastMove: postSolve.alternateResult.lastMove,
          arrows: [] as Arrow[],
          interactive: false,
        };
      }
      const pos = solutionPositions[inspectPly] ?? solutionPositions[solutionPositions.length - 1];
      return {
        fen: pos?.fen ?? activePuzzle.fen,
        lastMove: pos?.lastMove,
        arrows: [] as Arrow[],
        interactive: false,
      };
    }

    const pos = solutionPositions[plyIndex] ?? solutionPositions[0];
    const expectedUci = activePuzzle.solutionUcis[plyIndex];
    const hintArrows: Arrow[] =
      hintShown && expectedUci
        ? [{ from: expectedUci.slice(0, 2), to: expectedUci.slice(2, 4), color: 'green' }]
        : [];

    return {
      fen: pos?.fen ?? activePuzzle.fen,
      lastMove: pos?.lastMove,
      arrows: hintArrows,
      interactive: !isOpponentAutoReply,
    };
  }, [
    activePuzzle,
    checkingAlternate,
    validAlternate,
    postSolve,
    inspectPly,
    solutionPositions,
    plyIndex,
    hintShown,
    isOpponentAutoReply,
  ]);

  const progressPct =
    scopedPuzzles.length > 0
      ? Math.round((solvedCountInScope / scopedPuzzles.length) * 100)
      : 0;

  const fsrsPreview = useMemo(() => {
    if (!activePuzzle) return null;
    const card =
      cardsByKey.get(makePuzzleCardKey(activePuzzle)) ??
      createNewCard(
        'puzzle',
        positionKey(activePuzzle.fen),
        activePuzzle.solutionUcis[0] ?? 'e2e4',
        activePuzzle.solutionUcis.slice(0, 1),
      );
    return previewFsrsIntervals(card);
  }, [activePuzzle, cardsByKey]);

  const totalUserMoves = activePuzzle ? Math.ceil(activePuzzle.solutionUcis.length / 2) : 0;
  const currentUserMove = activePuzzle
    ? Math.min(totalUserMoves, Math.floor(plyIndex / 2) + 1)
    : 0;

  return (
    <div className="flex flex-1 flex-col">
      {/* Top Telemetry Bar (56px) */}
      <header className="flex min-h-14 shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-[#1E2633] bg-[#0D1118] px-4 py-2 lg:px-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <h1 className="font-display text-sm font-bold uppercase tracking-wider text-slate-100">
              Chess Lab
            </h1>
            <span className="rounded border border-teal-500/30 bg-teal-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-400">
              FSRS
            </span>
            {!isOnline && (
              <span className="rounded border border-amber-500/40 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                Offline
              </span>
            )}
          </div>

          <span className="hidden h-4 w-px bg-[#1E2633] sm:inline-block" />

          {packs.length > 0 && (
            <select
              aria-label="Puzzle pack"
              value={selectedPackId ?? ''}
              onChange={(e) => void handleSelectPack(e.target.value)}
              className="rounded-lg border border-[#1E2633] bg-[#11161F] px-2.5 py-1 text-xs font-medium text-slate-100 focus:border-teal-400 focus:outline-none"
            >
              {packs.map((pack) => (
                <option key={pack.id} value={pack.id}>
                  {pack.title} ({pack.puzzleCount})
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 rounded-lg border border-[#1E2633] bg-[#11161F] px-2.5 py-1 text-xs font-semibold text-slate-200 hover:border-teal-500/50 hover:bg-[#151B26]"
          >
            <Upload className="h-3.5 w-3.5 text-teal-400" />
            Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={(e) => void handleImportPack(e)}
            className="hidden"
          />

          {selectedPack && (
            <button
              type="button"
              onClick={() => void handleDeletePack()}
              className="flex items-center gap-1 rounded-lg border border-[#1E2633] bg-[#11161F] px-2 py-1 text-xs font-medium text-slate-400 hover:border-rose-500/50 hover:text-rose-300"
              title="Delete Pack"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          )}
        </div>

        {/* Right: STREAK, DUE, Segmented Mode Toggle, Mute & Shortcuts */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden items-center gap-1.5 font-mono text-xs tabular-nums md:flex">
            <div className="flex items-center gap-1.5 rounded border border-[#1E2633] bg-[#11161F] px-2 py-1 text-amber-400">
              <Flame className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider text-slate-500">Streak</span>
              <span className="font-bold">{streak}d</span>
            </div>
            <div className="flex items-center gap-1.5 rounded border border-[#1E2633] bg-[#11161F] px-2 py-1 text-teal-400">
              <span className="text-[10px] uppercase tracking-wider text-slate-500">Due</span>
              <span className="font-bold">{totalDue}</span>
            </div>
          </div>

          <div className="flex items-center gap-0.5 rounded-lg border border-[#1E2633] bg-[#11161F] p-0.5">
            <button
              type="button"
              onClick={() => void handleSelectMode('book')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                viewMode === 'book'
                  ? 'bg-teal-400 text-[#0A0D12]'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Book Order
            </button>
            <button
              type="button"
              onClick={() => void handleSelectMode('due')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                viewMode === 'due'
                  ? 'bg-teal-400 text-[#0A0D12]'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Due Reviews
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                  viewMode === 'due'
                    ? 'bg-[#0A0D12]/20 text-[#0A0D12]'
                    : 'bg-amber-500/15 text-amber-300'
                }`}
              >
                {dueCountInPack}
              </span>
            </button>
          </div>

          {onToggleMute && (
            <button
              type="button"
              onClick={onToggleMute}
              className="rounded-lg border border-[#1E2633] bg-[#11161F] p-1.5 text-slate-400 hover:border-slate-700 hover:text-slate-100"
              title={muted ? 'Unmute sounds (M)' : 'Mute sounds (M)'}
              aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          )}
          {onOpenShortcuts && (
            <button
              type="button"
              onClick={onOpenShortcuts}
              className="rounded-lg border border-[#1E2633] bg-[#11161F] p-1.5 text-slate-400 hover:border-slate-700 hover:text-slate-100"
              title="Keyboard shortcuts (?)"
              aria-label="Keyboard shortcuts"
            >
              <Keyboard className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 p-4 lg:p-5">
        {banner && (
          <div
            className={`mx-auto mb-4 flex max-w-[1440px] items-center justify-between rounded-lg border px-4 py-2 text-xs ${
              banner.kind === 'error'
                ? 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                : 'border-teal-500/30 bg-[#11161F] text-teal-200'
            }`}
          >
            <span>{banner.text}</span>
            <button
              type="button"
              onClick={() => setBanner(null)}
              className="font-semibold hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 3-Column Main Workspace */}
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-4 lg:grid-cols-[270px_minmax(340px,1fr)_320px] xl:grid-cols-[280px_minmax(420px,600px)_340px]">
          {/* Left Column: Repertoire Queue & Pack Progress */}
          <div className="space-y-4">
            {/* Repertoire Queue */}
            <section className="rounded-lg border border-[#1E2633] bg-[#11161F] p-3">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Repertoire Queue
                </span>
                {onOpenImport && (
                  <button
                    type="button"
                    onClick={onOpenImport}
                    className="inline-flex items-center gap-1 rounded border border-[#1E2633] bg-[#0D1118] px-1.5 py-0.5 text-[11px] font-medium text-teal-400 hover:border-teal-500/50"
                  >
                    <Plus className="h-3 w-3" />
                    Import
                  </button>
                )}
              </div>

              {repertoires.length === 0 ? (
                <div className="rounded border border-dashed border-[#1E2633] bg-[#0D1118] px-2.5 py-3 text-center text-xs text-slate-500">
                  No openings yet.
                </div>
              ) : (
                <div className="space-y-1.5">
                  {repertoires.map((rep) => {
                    const stats = statsByRepertoire?.get(rep.id);
                    const upToDate = stats ? stats.totalCards - stats.dueCards : 0;
                    const pct =
                      stats && stats.totalCards > 0
                        ? Math.round((upToDate / stats.totalCards) * 100)
                        : 0;
                    const isSelected = rep.id === selectedRepertoireId;

                    return (
                      <div
                        key={rep.id}
                        onClick={() => onSelectRepertoire?.(rep.id)}
                        className={`group cursor-pointer rounded-md border p-2.5 transition ${
                          isSelected
                            ? 'border-teal-500/40 bg-[#151B26]'
                            : 'border-[#1E2633] bg-[#0D1118] hover:border-slate-700 hover:bg-[#151B26]/80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <div className="flex min-w-0 items-center gap-1.5">
                            <span
                              className={`inline-block h-2 w-2 shrink-0 rounded-full border ${
                                rep.color === 'w'
                                  ? 'border-slate-300 bg-slate-100'
                                  : 'border-slate-600 bg-slate-950'
                              }`}
                            />
                            <span className="truncate text-xs font-semibold text-slate-100">
                              {rep.title}
                            </span>
                          </div>
                          {onDeleteRepertoire && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onDeleteRepertoire(rep.id);
                              }}
                              className="rounded p-0.5 text-slate-600 opacity-0 hover:text-rose-400 group-hover:opacity-100"
                              title="Delete opening"
                              aria-label="Delete opening"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                        {stats && (
                          <div className="mt-1.5">
                            <div className="mb-1 flex items-center justify-between font-mono text-[10px] tabular-nums">
                              <span className="text-slate-400">
                                {upToDate}/{stats.totalCards} up to date
                              </span>
                              <span className={stats.dueCards > 0 ? 'font-semibold text-teal-400' : 'text-slate-500'}>
                                {stats.dueCards} due
                              </span>
                            </div>
                            <div className="h-1 w-full overflow-hidden rounded-full bg-[#1E2633]">
                              <div
                                className="h-full rounded-full bg-teal-400 transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Pack Progress & Filters */}
            {selectedPack && (
              <section className="space-y-3 rounded-lg border border-[#1E2633] bg-[#11161F] p-3">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[11px]">
                    <span className="font-display font-semibold uppercase tracking-wider text-slate-400">
                      Pack Progress
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-teal-400">
                      {solvedCountInScope}/{scopedPuzzles.length} ({progressPct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1E2633]">
                    <div
                      className="h-full rounded-full bg-teal-400 transition-all"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* All / Unsolved / Failed filter pills */}
                <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#1E2633] bg-[#0D1118] p-1">
                  {(
                    [
                      ['all', 'All'],
                      ['unsolved', 'Unsolved'],
                      ['failed', 'Failed'],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => void handleSelectStatus(value)}
                      className={`rounded px-2 py-1 text-[11px] font-semibold transition ${
                        statusFilter === value
                          ? 'bg-teal-400/15 text-teal-400'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Chapter & Difficulty Filters */}
                <div className="space-y-2 border-t border-[#1E2633] pt-2.5">
                  <select
                    aria-label="Chapter filter"
                    value={chapterFilter}
                    onChange={(e) => void handleSelectChapter(e.target.value)}
                    className="w-full rounded border border-[#1E2633] bg-[#0D1118] px-2 py-1 text-xs text-slate-200 focus:border-teal-400 focus:outline-none"
                  >
                    <option value="all">All Chapters</option>
                    {chapters.map((ch) => (
                      <option key={ch} value={ch}>
                        {ch}
                      </option>
                    ))}
                  </select>

                  <div
                    role="group"
                    aria-label="Difficulty filter"
                    className="grid grid-cols-4 gap-1 rounded border border-[#1E2633] bg-[#0D1118] p-0.5"
                  >
                    {(
                      [
                        ['all', 'All'],
                        ['easy', 'Easy'],
                        ['medium', 'Med'],
                        ['hard', 'Hard'],
                      ] as const
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => void handleSelectDifficulty(value)}
                        className={`rounded px-1.5 py-0.5 text-[11px] font-medium transition ${
                          difficultyFilter === value
                            ? 'bg-[#1E2633] text-teal-400'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Center Column: Board Stage */}
          {!selectedPack ? (
            <div className="lg:col-span-2 rounded-lg border border-dashed border-[#1E2633] bg-[#11161F] p-8 text-center">
              <Puzzle className="mx-auto mb-3 h-8 w-8 text-amber-400" />
              <h2 className="font-display text-base font-semibold text-slate-100">
                No puzzle packs loaded
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Import a JSON puzzle pack to start solving tactics and scheduling reviews with FSRS.
              </p>
            </div>
          ) : !activePuzzle ? (
            <div className="lg:col-span-2 rounded-lg border border-teal-500/30 bg-[#11161F] p-8 text-center">
              <Sparkles className="mx-auto mb-3 h-7 w-7 text-teal-400" />
              <h2 className="font-display text-lg font-bold text-slate-100">
                {viewMode === 'due' ? 'No due puzzle reviews' : 'No matching puzzles'}
              </h2>
              <p className="mt-1.5 text-xs text-slate-400">
                {viewMode === 'due'
                  ? 'Solve puzzles in Book Order first or wait for scheduled FSRS reviews.'
                  : 'Adjust the chapter, difficulty, or status filter to view more puzzles.'}
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center gap-3">
                {/* Thin Header Bar */}
                <div className="flex w-full max-w-[600px] items-center justify-between gap-2 rounded-lg border border-[#1E2633] bg-[#11161F] px-3.5 py-2">
                  <div className="min-w-0 truncate text-xs font-semibold text-slate-200">
                    <span className="font-mono tabular-nums text-teal-400">
                      #{activePuzzle.number}
                    </span>{' '}
                    · {activePuzzle.chapter}
                  </div>
                  <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] tabular-nums">
                    <span className="rounded border border-[#1E2633] bg-[#0D1118] px-2 py-0.5 text-slate-300">
                      {totalUserMoves} {totalUserMoves === 1 ? 'move' : 'moves'}
                    </span>
                    {activePuzzle.pageRef && (
                      <span className="rounded border border-[#1E2633] bg-[#0D1118] px-2 py-0.5 text-slate-400">
                        {activePuzzle.pageRef}
                      </span>
                    )}
                  </div>
                </div>

                {/* 8x8 Chessboard */}
                <div className="w-full max-w-[600px] overflow-hidden rounded-lg border border-[#1E2633]">
                  <ChessBoard
                    fen={boardView.fen}
                    orientation={activePuzzle.sideToMove}
                    interactive={boardView.interactive}
                    lastMove={boardView.lastMove}
                    arrows={boardView.arrows}
                    resetNonce={resetNonce}
                    onMove={(uci, san) => void handleBoardMove(uci, san)}
                  />
                </div>

                {/* Bottom Action Bar */}
                <div className="flex w-full max-w-[600px] items-center justify-between gap-2 rounded-lg border border-[#1E2633] bg-[#11161F] px-3.5 py-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block h-2.5 w-2.5 rounded-sm border ${
                        activePuzzle.sideToMove === 'w'
                          ? 'border-slate-300 bg-slate-100'
                          : 'border-slate-600 bg-slate-950'
                      }`}
                    />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                      {activePuzzle.sideToMove === 'w' ? 'White to move' : 'Black to move'}
                    </span>
                  </div>

                  {!postSolve && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleHint}
                        disabled={
                          Boolean(checkingAlternate) ||
                          Boolean(validAlternate) ||
                          isOpponentAutoReply
                        }
                        className="flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-[#0D1118] px-2.5 py-1 text-xs font-medium text-amber-300 hover:border-amber-400/60 hover:bg-[#151B26] disabled:opacity-40"
                      >
                        <kbd className="rounded border border-[#1E2633] bg-[#11161F] px-1 font-mono text-[10px] text-amber-400">
                          H
                        </kbd>
                        <Lightbulb className="h-3.5 w-3.5" />
                        Hint
                      </button>
                      <button
                        type="button"
                        onClick={handleShowSolution}
                        disabled={Boolean(checkingAlternate) || Boolean(validAlternate)}
                        className="flex items-center gap-1.5 rounded-md border border-[#1E2633] bg-[#0D1118] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-slate-600 hover:bg-[#151B26] disabled:opacity-40"
                      >
                        <kbd className="rounded border border-[#1E2633] bg-[#11161F] px-1 font-mono text-[10px] text-slate-400">
                          Space
                        </kbd>
                        <Eye className="h-3.5 w-3.5" />
                        Solution
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Tactical Command & FSRS */}
              <div className="space-y-4">
                {checkingAlternate && (
                  <div className="flex items-center gap-2.5 rounded-lg border border-sky-500/40 bg-[#11161F] p-3.5 text-xs font-medium text-sky-200">
                    <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
                    <span>Checking alternate with Stockfish...</span>
                  </div>
                )}

                {validAlternate && (
                  <div className="rounded-lg border border-teal-500/40 bg-[#11161F] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="font-display text-sm font-semibold text-teal-300">
                          Valid alternate: {validAlternate.playedSan}
                        </div>
                        <p className="mt-1 text-xs text-slate-300">
                          {validAlternate.result.reason === 'forced-mate'
                            ? 'Stockfish found a forced mate with this move.'
                            : 'Stockfish confirms this move is within 50 cp of the book solution.'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCountAlternateAsSolved}
                        className="shrink-0 rounded-md bg-teal-400 px-3 py-1.5 text-xs font-semibold text-[#0A0D12] hover:bg-teal-300"
                      >
                        Count as Solved
                      </button>
                    </div>
                  </div>
                )}

                {wrongMoveSan && !postSolve && !checkingAlternate && !validAlternate && (
                  <div className="rounded-lg border border-rose-500/40 bg-[#11161F] p-3.5 text-xs text-rose-200">
                    <span className="font-mono font-semibold text-rose-300">{wrongMoveSan}</span> is
                    not the best move (rated Again in FSRS). Try again or use Hint / Solution.
                  </div>
                )}

                {/* Top Card: Tactical Command / Post-Solve */}
                {postSolve ? (
                  <div
                    className={`rounded-lg border bg-[#11161F] p-4 ${
                      postSolve.failed ? 'border-amber-500/40' : 'border-teal-500/40'
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2
                          className={`h-4 w-4 ${
                            postSolve.failed ? 'text-amber-400' : 'text-teal-400'
                          }`}
                        />
                        <span className="font-display text-sm font-bold text-slate-100">
                          {postSolve.failed ? 'Puzzle Complete (Rated Again)' : 'Solved!'}
                        </span>
                        {!postSolve.failed && (
                          <span className="rounded bg-teal-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
                            {postSolve.selectedRating === 2
                              ? 'Rated Hard'
                              : postSolve.selectedRating === 4
                                ? 'Rated Easy'
                                : 'Rated Good'}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs tabular-nums text-slate-400">
                        {(postSolve.durationMs / 1000).toFixed(1)}s
                      </span>
                    </div>

                    {postSolve.puzzle.explanation && (
                      <p className="mb-4 text-xs leading-relaxed text-slate-300">
                        {postSolve.puzzle.explanation}
                      </p>
                    )}

                    <div className="mb-4">
                      <div className="mb-1.5 font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Solution Moves
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => setInspectPly(0)}
                          className={`rounded border px-2 py-1 text-xs font-medium ${
                            inspectPly === 0
                              ? 'border-teal-400 bg-teal-500/15 text-teal-300'
                              : 'border-[#1E2633] bg-[#0D1118] text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          Start
                        </button>
                        {moveLabels.map((label, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setInspectPly(idx + 1)}
                            className={`rounded border px-2 py-1 font-mono text-xs tabular-nums ${
                              inspectPly === idx + 1
                                ? 'border-teal-400 bg-teal-500/15 text-teal-300'
                                : 'border-[#1E2633] bg-[#0D1118] text-slate-200 hover:border-slate-600'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                        {postSolve.alternateResult && (
                          <button
                            type="button"
                            onClick={() => setInspectPly(-1)}
                            className={`rounded border px-2 py-1 font-mono text-xs tabular-nums ${
                              inspectPly === -1
                                ? 'border-sky-500 bg-sky-500/15 text-sky-300'
                                : 'border-[#1E2633] bg-[#0D1118] text-sky-300 hover:border-slate-600'
                            }`}
                          >
                            Alt: {postSolve.alternateResult.playedSan}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E2633] pt-3">
                      {!postSolve.failed ? (
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[11px] text-slate-500">FSRS:</span>
                          <button
                            type="button"
                            disabled={submitting}
                            onClick={() =>
                              setPostSolve((prev) =>
                                prev ? { ...prev, selectedRating: 2 } : prev,
                              )
                            }
                            className={`rounded border px-2.5 py-1 text-xs font-medium ${
                              postSolve.selectedRating === 2
                                ? 'border-amber-500 bg-amber-500/20 text-amber-200'
                                : 'border-[#1E2633] bg-[#0D1118] text-amber-300 hover:border-amber-500'
                            }`}
                          >
                            Hard
                          </button>
                          <button
                            type="button"
                            disabled={submitting}
                            onClick={() =>
                              setPostSolve((prev) =>
                                prev ? { ...prev, selectedRating: 4 } : prev,
                              )
                            }
                            className={`rounded border px-2.5 py-1 text-xs font-medium ${
                              postSolve.selectedRating === 4
                                ? 'border-sky-500 bg-sky-500/20 text-sky-200'
                                : 'border-[#1E2633] bg-[#0D1118] text-sky-300 hover:border-sky-500'
                            }`}
                          >
                            Easy
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-amber-300/80">
                          Scheduled for review via FSRS
                        </span>
                      )}

                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => void handleNextPuzzle()}
                        className="flex items-center gap-1.5 rounded-md bg-teal-400 px-3.5 py-1.5 text-xs font-semibold text-[#0A0D12] hover:bg-teal-300 disabled:opacity-50"
                      >
                        Next Puzzle
                        <ArrowRight className="h-3.5 w-3.5" />
                        <kbd className="ml-0.5 rounded bg-[#0A0D12]/20 px-1 font-mono text-[10px]">
                          Enter
                        </kbd>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg border border-[#1E2633] bg-[#11161F] p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-display text-xs font-bold uppercase tracking-wider text-teal-400">
                        {isOpponentAutoReply ? 'Opponent replying...' : 'Find the Best Move'}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-slate-400">
                        Move {currentUserMove} of {totalUserMoves}
                      </span>
                    </div>
                    <p className="text-sm text-slate-200">{activePuzzle.prompt}</p>

                    {/* Sequential Move-Input Slots */}
                    <div className="mt-4 space-y-1.5">
                      {Array.from({ length: totalUserMoves }, (_, slotIdx) => {
                        const ply = slotIdx * 2;
                        const completed = ply < plyIndex;
                        const isCurrent = ply === plyIndex;
                        const label = completed ? moveLabels[ply] : null;

                        return (
                          <div
                            key={slotIdx}
                            className={`flex items-center justify-between rounded-md border px-3 py-2 font-mono text-xs tabular-nums ${
                              completed
                                ? 'border-teal-500/40 bg-teal-500/10 text-teal-300'
                                : isCurrent
                                  ? 'border-teal-400/70 bg-[#151B26] text-slate-100'
                                  : 'border-[#1E2633] bg-[#0D1118] text-slate-500'
                            }`}
                          >
                            <span className="text-[11px] uppercase tracking-wider">
                              Move {slotIdx + 1}
                            </span>
                            {completed ? (
                              <span className="flex items-center gap-1 font-semibold">
                                <Check className="h-3.5 w-3.5 text-teal-400" />
                                {label}
                              </span>
                            ) : isCurrent ? (
                              <span className="text-[11px] text-teal-400">Your move…</span>
                            ) : (
                              <span>—</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Bottom Card: FSRS Next Interval Preview */}
                {fsrsPreview && (
                  <div className="rounded-lg border border-[#1E2633] bg-[#11161F] p-4">
                    <div className="mb-2.5 font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      FSRS Next Interval Preview
                    </div>
                    <div className="grid grid-cols-3 gap-2 font-mono tabular-nums">
                      <div className="rounded-md border border-rose-500/25 bg-[#0D1118] px-2.5 py-2 text-center">
                        <div className="text-[10px] uppercase tracking-wider text-rose-400">
                          Again
                        </div>
                        <div className="mt-0.5 text-xs font-bold text-slate-100">
                          {fsrsPreview.again}
                        </div>
                      </div>
                      <div className="rounded-md border border-teal-500/30 bg-[#0D1118] px-2.5 py-2 text-center">
                        <div className="text-[10px] uppercase tracking-wider text-teal-400">
                          Good
                        </div>
                        <div className="mt-0.5 text-xs font-bold text-slate-100">
                          {fsrsPreview.good}
                        </div>
                      </div>
                      <div className="rounded-md border border-sky-500/25 bg-[#0D1118] px-2.5 py-2 text-center">
                        <div className="text-[10px] uppercase tracking-wider text-sky-400">
                          Easy
                        </div>
                        <div className="mt-0.5 text-xs font-bold text-slate-100">
                          {fsrsPreview.easy}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
