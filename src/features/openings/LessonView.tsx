import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  GitBranch,
  CheckCircle2,
  XCircle,
  BookOpen,
  Pencil,
  Save,
  X,
} from 'lucide-react';
import type {
  AnnotationColor,
  Arrow,
  Exercise,
  Highlight,
  Repertoire,
  RepertoireNode,
} from '../../core/validation/schemas';
import { positionKeyToFen, START_FEN } from '../../core/chess/positionKey';
import { getPathToNode } from '../../core/chess/drillPlanner';
import { updateNodeContent } from '../../data/local/db';
import { playSound } from '../../core/sound';
import { ChessBoard } from '../../components/ChessBoard';

interface LessonViewProps {
  repertoire: Repertoire;
  nodes: RepertoireNode[];
}

export function LessonView({ repertoire, nodes }: LessonViewProps) {
  const [currentNodeId, setCurrentNodeId] = useState<string | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [editing, setEditing] = useState(false);
  const [draftComment, setDraftComment] = useState('');
  const [draftArrows, setDraftArrows] = useState<Arrow[]>([]);
  const [arrowFrom, setArrowFrom] = useState('');
  const [arrowTo, setArrowTo] = useState('');
  const [arrowColor, setArrowColor] = useState<AnnotationColor>('green');
  const [draftHighlights, setDraftHighlights] = useState<Highlight[]>([]);
  const [highlightSquare, setHighlightSquare] = useState('');
  const [highlightColor, setHighlightColor] = useState<AnnotationColor>('green');
  const [draftPrompt, setDraftPrompt] = useState('');
  const [draftChoices, setDraftChoices] = useState('');
  const [draftAnswerIdx, setDraftAnswerIdx] = useState(0);
  const [draftExplanation, setDraftExplanation] = useState('');
  const [editorError, setEditorError] = useState<string | null>(null);

  // Reset position when switching repertoires
  useEffect(() => {
    setCurrentNodeId(null);
    setSelectedChoice(null);
    setEditing(false);
  }, [repertoire.id]);

  const { nodesById, childrenByParent } = useMemo(() => {
    const byId = new Map<string, RepertoireNode>();
    const children = new Map<string | null, RepertoireNode[]>();
    for (const n of nodes) {
      byId.set(n.id, n);
      const list = children.get(n.parentId) ?? [];
      list.push(n);
      children.set(n.parentId, list);
    }
    for (const list of children.values()) {
      list.sort((a, b) => a.sort - b.sort);
    }
    return { nodesById: byId, childrenByParent: children };
  }, [nodes]);

  const currentNode = currentNodeId ? nodesById.get(currentNodeId) ?? null : null;
  const nextChildren = childrenByParent.get(currentNodeId) ?? [];
  const path = useMemo(
    () => (currentNodeId ? getPathToNode(nodesById, currentNodeId) : []),
    [nodesById, currentNodeId],
  );

  const fen = currentNode ? positionKeyToFen(currentNode.positionKey) : START_FEN;
  const lastMove: [string, string] | undefined = currentNode
    ? [currentNode.uci.slice(0, 2), currentNode.uci.slice(2, 4)]
    : undefined;

  const goTo = (id: string | null) => {
    setCurrentNodeId(id);
    setSelectedChoice(null);
    setEditing(false);
    if (id) playSound('move');
  };

  const openEditor = () => {
    if (!currentNode) return;
    setDraftComment(currentNode.comment ?? '');
    setDraftArrows(currentNode.arrows ?? []);
    setArrowFrom('');
    setArrowTo('');
    setArrowColor('green');
    setDraftHighlights(currentNode.highlights ?? []);
    setHighlightSquare('');
    setHighlightColor('green');
    setDraftPrompt(currentNode.exercise?.prompt ?? '');
    setDraftChoices(currentNode.exercise?.choices.join('\n') ?? '');
    setDraftAnswerIdx(currentNode.exercise?.answerIndex ?? 0);
    setDraftExplanation(currentNode.exercise?.explanation ?? '');
    setEditorError(null);
    setEditing(true);
  };

  const addDraftArrow = () => {
    setEditorError(null);
    const from = arrowFrom.trim().toLowerCase();
    const to = arrowTo.trim().toLowerCase();
    if (!/^[a-h][1-8]$/.test(from) || !/^[a-h][1-8]$/.test(to) || from === to) {
      setEditorError('Arrow requires valid distinct squares (e.g. e2 and e4).');
      return;
    }
    setDraftArrows((prev) => [
      ...prev.filter((a) => !(a.from === from && a.to === to)),
      { from, to, color: arrowColor },
    ]);
    setArrowFrom('');
    setArrowTo('');
  };

  const addDraftHighlight = () => {
    setEditorError(null);
    const square = highlightSquare.trim().toLowerCase();
    if (!/^[a-h][1-8]$/.test(square)) {
      setEditorError('Highlight requires a valid square (e.g. d5).');
      return;
    }
    setDraftHighlights((prev) => [
      ...prev.filter((h) => h.square !== square),
      { square, color: highlightColor },
    ]);
    setHighlightSquare('');
  };

  const parsedDraftChoices = useMemo(
    () =>
      draftChoices
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    [draftChoices],
  );

  const saveEditor = async () => {
    if (!currentNode) return;
    setEditorError(null);
    const choices = parsedDraftChoices;
    if (draftPrompt.trim() && choices.length < 2) {
      setEditorError('Check question requires at least 2 non-empty choices.');
      return;
    }
    let exercise: Exercise | undefined;
    if (draftPrompt.trim() && choices.length >= 2) {
      exercise = {
        prompt: draftPrompt.trim(),
        choices,
        answerIndex: Math.min(Math.max(0, draftAnswerIdx), choices.length - 1),
        explanation: draftExplanation.trim() || 'Review this position carefully.',
      };
    }
    await updateNodeContent(currentNode.id, {
      comment: draftComment,
      arrows: draftArrows,
      highlights: draftHighlights,
      exercise,
    });
    setEditing(false);
  };

  const handleNext = () => {
    if (nextChildren.length > 0) goTo(nextChildren[0].id);
  };

  const handlePrev = () => {
    if (currentNode) goTo(currentNode.parentId);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && editing) {
        e.preventDefault();
        setEditing(false);
        return;
      }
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
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (nextChildren.length > 0) goTo(nextChildren[0].id);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentNode) goTo(currentNode.parentId);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(null);
      } else if ((e.key === 'e' || e.key === 'E') && currentNode && !editing) {
        e.preventDefault();
        openEditor();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentNode, nextChildren, editing]);

  const handleBoardMove = (uci: string) => {
    const matched = nextChildren.find((c) => c.uci === uci);
    if (matched) goTo(matched.id);
  };

  const exercise = currentNode?.exercise;
  const formatMoveChip = (n: RepertoireNode) =>
    n.ply % 2 === 1
      ? `${Math.ceil(n.ply / 2)}. ${n.san}`
      : `${Math.ceil(n.ply / 2)}...${n.san}`;

  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(340px,1fr)_320px] xl:grid-cols-[minmax(420px,600px)_340px]">
      <div className="flex flex-col items-center gap-3">
        {/* Thin Header Strip */}
        <div className="flex w-full max-w-[600px] items-center justify-between gap-2 rounded-lg border border-[#1E2633] bg-[#11161F] px-3.5 py-2">
          <div className="min-w-0 truncate text-xs font-semibold text-slate-200">
            <span className="font-mono tabular-nums text-teal-400">
              {currentNode ? formatMoveChip(currentNode) : 'Start'}
            </span>{' '}
            · {repertoire.title}
          </div>
          <span className="shrink-0 rounded border border-[#1E2633] bg-[#0D1118] px-2 py-0.5 font-mono text-[11px] text-slate-300">
            {repertoire.color === 'w' ? 'White view' : 'Black view'}
          </span>
        </div>

        {/* 8x8 Chessboard */}
        <div className="w-full max-w-[600px] overflow-hidden rounded-lg border border-[#1E2633]">
          <ChessBoard
            fen={fen}
            orientation={repertoire.color}
            interactive={nextChildren.length > 0}
            lastMove={lastMove}
            arrows={editing ? draftArrows : currentNode?.arrows}
            highlights={editing ? draftHighlights : currentNode?.highlights}
            onMove={handleBoardMove}
          />
        </div>

        {/* Bottom Action Bar */}
        <div className="flex w-full max-w-[600px] items-center justify-between rounded-lg border border-[#1E2633] bg-[#11161F] px-3.5 py-2">
          <button
            type="button"
            onClick={() => goTo(null)}
            disabled={!currentNode}
            className="flex items-center gap-1.5 rounded-md border border-[#1E2633] bg-[#0D1118] px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-slate-600 hover:bg-[#151B26] disabled:opacity-40"
            title="Reset (Home)"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Start
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!currentNode}
              className="flex items-center gap-1 rounded-md border border-[#1E2633] bg-[#0D1118] px-3 py-1 text-xs font-medium text-slate-200 hover:border-slate-600 hover:bg-[#151B26] disabled:opacity-40"
              title="Previous move (Left Arrow)"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={nextChildren.length === 0}
              className="flex items-center gap-1 rounded-md bg-teal-400 px-3.5 py-1 text-xs font-semibold text-[#0A0D12] hover:bg-teal-300 disabled:opacity-40"
              title="Next move (Right Arrow)"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* LINE PATH */}
        <div className="rounded-lg border border-[#1E2633] bg-[#11161F] p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <BookOpen className="h-3.5 w-3.5 text-teal-400" />
              Line Path
            </div>
            <span className="font-mono text-[11px] tabular-nums text-slate-400">
              Ply {path.length}
            </span>
          </div>
          {path.length === 0 ? (
            <p className="text-xs leading-relaxed text-slate-400">
              Starting position. Use{' '}
              <kbd className="rounded border border-[#1E2633] bg-[#0D1118] px-1.5 py-0.5 font-mono text-[10px] text-slate-200">
                ←
              </kbd>{' '}
              <kbd className="rounded border border-[#1E2633] bg-[#0D1118] px-1.5 py-0.5 font-mono text-[10px] text-slate-200">
                →
              </kbd>{' '}
              or play a move on the board.
            </p>
          ) : (
            <>
              <div className="flex flex-wrap gap-1.5">
                {path.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => goTo(n.id)}
                    className={`rounded px-2 py-1 font-mono text-xs transition ${
                      n.id === currentNodeId
                        ? 'bg-teal-400 font-bold text-[#0A0D12]'
                        : 'border border-[#1E2633] bg-[#0D1118] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {n.ply % 2 === 1 ? `${Math.ceil(n.ply / 2)}. ` : ''}
                    {n.san}
                  </button>
                ))}
              </div>
              <div className="mt-2.5 font-mono text-[10px] text-slate-500">
                Use ← / → arrows to step through the line
              </div>
            </>
          )}
        </div>

        {/* Opening / Move Explanation Card */}
        <div className="rounded-lg border border-[#1E2633] bg-[#11161F] p-4">
          {currentNode ? (
            <>
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-zinc-800 px-2.5 py-1 font-mono text-sm font-bold text-emerald-400">
                    {currentNode.ply % 2 === 1
                      ? `${Math.ceil(currentNode.ply / 2)}. ${currentNode.san}`
                      : `${Math.ceil(currentNode.ply / 2)}... ${currentNode.san}`}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {currentNode.isUserMove ? 'Your repertoire move' : 'Opponent response'}
                  </span>
                </div>
                {!editing ? (
                  <button
                    type="button"
                    onClick={openEditor}
                    className="flex items-center gap-1 rounded-md border border-zinc-700 px-2 py-1 text-[11px] font-medium text-zinc-300 hover:bg-zinc-800"
                  >
                    <Pencil className="h-3 w-3" />
                    Edit
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="rounded-md p-1 text-zinc-400 hover:bg-zinc-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {editing ? (
                <div className="mt-3 space-y-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-zinc-400">
                      Move Explanation (&ldquo;why&rdquo;)
                    </label>
                    <textarea
                      rows={3}
                      value={draftComment}
                      onChange={(e) => setDraftComment(e.target.value)}
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2.5 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div className="border-t border-zinc-800 pt-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                        Board Arrows
                      </span>
                      {draftArrows.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setDraftArrows([])}
                          className="text-[11px] text-zinc-400 hover:text-rose-300"
                        >
                          Clear Arrows
                        </button>
                      )}
                    </div>
                    <div className="mb-2 flex flex-wrap items-center gap-1.5">
                      <input
                        type="text"
                        value={arrowFrom}
                        onChange={(e) => setArrowFrom(e.target.value)}
                        placeholder="From (e2)"
                        aria-label="Arrow from square"
                        maxLength={2}
                        className="w-20 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 font-mono text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={arrowTo}
                        onChange={(e) => setArrowTo(e.target.value)}
                        placeholder="To (e4)"
                        aria-label="Arrow to square"
                        maxLength={2}
                        className="w-20 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 font-mono text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
                      />
                      <select
                        value={arrowColor}
                        onChange={(e) => setArrowColor(e.target.value as AnnotationColor)}
                        aria-label="Arrow color"
                        className="rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs text-zinc-100"
                      >
                        <option value="green">Green</option>
                        <option value="red">Red</option>
                        <option value="yellow">Yellow</option>
                        <option value="blue">Blue</option>
                      </select>
                      <button
                        type="button"
                        onClick={addDraftArrow}
                        className="rounded-md border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:bg-zinc-700"
                      >
                        Add Arrow
                      </button>
                    </div>
                    {draftArrows.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {draftArrows.map((a) => (
                          <span
                            key={`${a.from}-${a.to}-${a.color}`}
                            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-200"
                          >
                            <span className="capitalize text-zinc-400">{a.color}</span>
                            {a.from}→{a.to}
                            <button
                              type="button"
                              aria-label={`Remove arrow ${a.from} to ${a.to}`}
                              onClick={() =>
                                setDraftArrows((prev) =>
                                  prev.filter((item) => !(item.from === a.from && item.to === a.to)),
                                )
                              }
                              className="text-zinc-500 hover:text-rose-400"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border-t border-zinc-800 pt-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                        Square Highlights
                      </span>
                      {draftHighlights.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setDraftHighlights([])}
                          className="text-[11px] text-zinc-400 hover:text-rose-300"
                        >
                          Clear Highlights
                        </button>
                      )}
                    </div>
                    <div className="mb-2 flex flex-wrap items-center gap-1.5">
                      <input
                        type="text"
                        value={highlightSquare}
                        onChange={(e) => setHighlightSquare(e.target.value)}
                        placeholder="Square (d5)"
                        aria-label="Highlight square"
                        maxLength={2}
                        className="w-24 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 font-mono text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
                      />
                      <select
                        value={highlightColor}
                        onChange={(e) => setHighlightColor(e.target.value as AnnotationColor)}
                        aria-label="Highlight color"
                        className="rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs text-zinc-100"
                      >
                        <option value="green">Green</option>
                        <option value="red">Red</option>
                        <option value="yellow">Yellow</option>
                        <option value="blue">Blue</option>
                      </select>
                      <button
                        type="button"
                        onClick={addDraftHighlight}
                        className="rounded-md border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:bg-zinc-700"
                      >
                        Add Highlight
                      </button>
                    </div>
                    {draftHighlights.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {draftHighlights.map((h) => (
                          <span
                            key={`${h.square}-${h.color}`}
                            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-200"
                          >
                            <span className="capitalize text-zinc-400">{h.color}</span>
                            {h.square}
                            <button
                              type="button"
                              aria-label={`Remove highlight ${h.square}`}
                              onClick={() =>
                                setDraftHighlights((prev) =>
                                  prev.filter((item) => item.square !== h.square),
                                )
                              }
                              className="text-zinc-500 hover:text-rose-400"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border-t border-zinc-800 pt-3">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      Optional Quick Check Question
                    </div>
                    <input
                      type="text"
                      value={draftPrompt}
                      onChange={(e) => setDraftPrompt(e.target.value)}
                      placeholder="Question prompt (leave blank to remove)"
                      className="mb-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      value={draftChoices}
                      onChange={(e) => setDraftChoices(e.target.value)}
                      placeholder="One answer choice per line (min 2)"
                      className="mb-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
                    />
                    {parsedDraftChoices.length > 0 && (
                      <div className="mb-2 space-y-1">
                        <div className="text-[11px] text-zinc-400">Correct choice:</div>
                        <div className="flex flex-wrap gap-1.5">
                          {parsedDraftChoices.map((choice, idx) => {
                            const selected =
                              Math.min(Math.max(0, draftAnswerIdx), parsedDraftChoices.length - 1) ===
                              idx;
                            return (
                              <button
                                key={`${idx}-${choice}`}
                                type="button"
                                onClick={() => setDraftAnswerIdx(idx)}
                                className={`rounded-md border px-2 py-1 text-[11px] font-medium transition ${
                                  selected
                                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                                    : 'border-zinc-700 bg-zinc-950 text-zinc-400 hover:text-zinc-200'
                                }`}
                              >
                                Choice {idx + 1}: {choice.slice(0, 24)}
                                {choice.length > 24 ? '…' : ''}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    <input
                      type="text"
                      value={draftExplanation}
                      onChange={(e) => setDraftExplanation(e.target.value)}
                      placeholder="Explanation shown after answering"
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  {editorError && (
                    <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                      {editorError}
                    </div>
                  )}
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => void saveEditor()}
                      className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
                    >
                      <Save className="h-3.5 w-3.5" />
                      Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-sm leading-relaxed text-zinc-200">
                  {currentNode.comment ?? 'No note for this move yet. Click Edit to add one.'}
                </p>
              )}
            </>
          ) : (
            <>
              <h3 className="mb-1 text-base font-semibold text-zinc-100">{repertoire.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {repertoire.description || 'Step through the opening variations to learn the key ideas before drilling.'}
              </p>
            </>
          )}
        </div>

        {/* Interactive Check Question */}
        {exercise && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-5">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Quick Check
            </div>
            <p className="mb-3 text-sm font-medium text-zinc-100">{exercise.prompt}</p>
            <div className="space-y-2">
              {exercise.choices.map((choice, idx) => {
                const isSelected = selectedChoice === idx;
                const isCorrect = idx === exercise.answerIndex;
                let style =
                  'border-zinc-700 bg-zinc-900/80 text-zinc-200 hover:border-zinc-500';
                if (selectedChoice !== null) {
                  if (isCorrect) {
                    style = 'border-emerald-500 bg-emerald-500/15 text-emerald-200';
                  } else if (isSelected) {
                    style = 'border-rose-500 bg-rose-500/15 text-rose-200';
                  } else {
                    style = 'border-zinc-800 bg-zinc-900/40 text-zinc-500';
                  }
                }
                return (
                  <button
                    key={`${idx}-${choice}`}
                    type="button"
                    onClick={() => setSelectedChoice(idx)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm transition ${style}`}
                  >
                    <span>{choice}</span>
                    {selectedChoice !== null && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    )}
                    {selectedChoice !== null && isSelected && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                    )}
                  </button>
                );
              })}
            </div>
            {selectedChoice !== null && (
              <p className="mt-3 rounded-lg bg-zinc-900/90 p-3 text-xs leading-relaxed text-zinc-300">
                {exercise.explanation}
              </p>
            )}
          </div>
        )}

        {/* NEXT MOVE */}
        {nextChildren.length > 0 && (
          <div className="rounded-lg border border-[#1E2633] bg-[#11161F] p-4">
            <div className="mb-2.5 flex items-center gap-2 font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <GitBranch className="h-3.5 w-3.5 text-teal-400" />
              {nextChildren.length > 1 ? 'Choose Continuation' : 'Next Move'}
            </div>
            <div className="flex flex-wrap gap-2">
              {nextChildren.map((child, idx) => (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => goTo(child.id)}
                  className="flex items-center gap-2 rounded-md border border-[#1E2633] bg-[#0D1118] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-teal-500/60 hover:text-teal-300"
                >
                  <span className="font-mono font-bold">{formatMoveChip(child)}</span>
                  {idx === 0 && nextChildren.length > 1 && (
                    <span className="rounded bg-[#151B26] px-1.5 py-0.5 text-[10px] text-slate-400">
                      Main
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
