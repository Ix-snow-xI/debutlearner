import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Lightbulb,
  Zap,
  GitCommitHorizontal,
  ArrowRight,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type {
  Arrow,
  CardRecord,
  Repertoire,
  RepertoireNode,
  ReviewRating,
} from '../../core/validation/schemas';
import { positionKeyToFen, START_FEN } from '../../core/chess/positionKey';
import {
  nodeCardKey,
  pickNextDrillLine,
  type DrillSessionPlan,
} from '../../core/chess/drillPlanner';
import { getMeta, recordCardReview, setMeta } from '../../data/local/db';
import { playSound } from '../../core/sound';
import { ChessBoard } from '../../components/ChessBoard';

interface DrillViewProps {
  repertoire: Repertoire;
  nodes: RepertoireNode[];
  cardsByKey: Map<string, CardRecord>;
  onSwitchToLesson: () => void;
}

type DrillMode = 'line-walk' | 'flashcard';

interface PendingFeedback {
  node: RepertoireNode;
  cardKey: string;
  failed: boolean;
  durationMs: number;
  selectedRating: ReviewRating;
}

export function DrillView({
  repertoire,
  nodes,
  cardsByKey,
  onSwitchToLesson,
}: DrillViewProps) {
  const [drillMode, setDrillMode] = useState<DrillMode>('line-walk');
  const [plan, setPlan] = useState<DrillSessionPlan | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [failedCurrent, setFailedCurrent] = useState(false);
  const [wrongMoveSan, setWrongMoveSan] = useState<string | null>(null);
  const [resetNonce, setResetNonce] = useState(0);
  const [pendingFeedback, setPendingFeedback] = useState<PendingFeedback | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const promptStartedAt = useRef<number>(Date.now());
  const cardsRef = useRef(cardsByKey);
  cardsRef.current = cardsByKey;
  const userToggledModeRef = useRef(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    void getMeta<DrillMode>('drillMode').then((saved) => {
      if (cancelled || userToggledModeRef.current) return;
      if (saved === 'line-walk' || saved === 'flashcard') {
        setDrillMode(saved);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleModeChange = (nextMode: DrillMode) => {
    userToggledModeRef.current = true;
    setDrillMode(nextMode);
    void setMeta('drillMode', nextMode);
  };

  const startNextLine = useCallback(
    (skipKeys: Set<string> = new Set()) => {
      const next = pickNextDrillLine(nodes, cardsRef.current, new Date(), skipKeys);
      setPlan(next);
      setPendingFeedback(null);
      setFailedCurrent(false);
      setWrongMoveSan(null);
      if (next) {
        setStepIndex(drillMode === 'flashcard' ? next.firstDueIndex : 0);
        promptStartedAt.current = Date.now();
      } else {
        setStepIndex(0);
      }
    },
    [nodes, drillMode],
  );

  useEffect(() => {
    setCompletedCount(0);
  }, [repertoire.id]);

  // Start a drill line when repertoire, nodes, or drill mode changes
  useEffect(() => {
    startNextLine();
  }, [repertoire.id, startNextLine]);

  const currentNode = plan ? plan.line[stepIndex] ?? null : null;
  const isDuePrompt = Boolean(
    plan &&
      currentNode &&
      currentNode.isUserMove &&
      plan.dueNodeIds.has(currentNode.id) &&
      !pendingFeedback,
  );

  // Fast auto-replay for setup moves and opponent replies
  useEffect(() => {
    if (!plan || !currentNode || pendingFeedback) return;
    if (isDuePrompt) {
      promptStartedAt.current = Date.now();
      return;
    }

    const delay = drillMode === 'flashcard' ? 80 : 250;
    const timer = window.setTimeout(() => {
      if (stepIndex + 1 < plan.line.length) {
        setStepIndex((i) => i + 1);
      } else {
        startNextLine();
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [plan, currentNode, isDuePrompt, pendingFeedback, stepIndex, drillMode, startNextLine]);

  const commitAndAdvance = useCallback(
    async (overrideRating?: ReviewRating) => {
      if (!pendingFeedback || !plan || submittingRef.current) return;
      submittingRef.current = true;
      setSubmitting(true);
      try {
        const rating = overrideRating ?? pendingFeedback.selectedRating;
        const updatedCard = await recordCardReview(
          pendingFeedback.cardKey,
          rating,
          pendingFeedback.durationMs,
        );
        if (updatedCard) {
          const nextMap = new Map(cardsRef.current);
          nextMap.set(updatedCard.cardKey, updatedCard);
          cardsRef.current = nextMap;
        }
        setCompletedCount((c) => c + 1);

        const nextIdx = stepIndex + 1;
        const reviewedKey = pendingFeedback.cardKey;
        setPendingFeedback(null);
        setFailedCurrent(false);
        setWrongMoveSan(null);

        // Find next due card on this line, or pick a fresh line
        let nextDueIdx = -1;
        for (let i = nextIdx; i < plan.line.length; i++) {
          if (plan.dueNodeIds.has(plan.line[i].id)) {
            nextDueIdx = i;
            break;
          }
        }

        if (nextDueIdx !== -1) {
          setStepIndex(drillMode === 'flashcard' ? nextDueIdx : nextIdx);
        } else {
          // Small tick so Dexie live query catches up; also skip just-reviewed key if Again was scheduled immediately
          startNextLine(rating === 1 ? new Set() : new Set([reviewedKey]));
        }
      } finally {
        submittingRef.current = false;
        setSubmitting(false);
      }
    },
    [pendingFeedback, plan, stepIndex, drillMode, startNextLine],
  );

  // Keyboard shortcuts: H for hint; Space/Enter/2/3/4 on feedback card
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
      if (pendingFeedback) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          void commitAndAdvance();
        } else if (!pendingFeedback.failed && e.key === '2') {
          e.preventDefault();
          void commitAndAdvance(2);
        } else if (!pendingFeedback.failed && e.key === '3') {
          e.preventDefault();
          void commitAndAdvance(3);
        } else if (!pendingFeedback.failed && e.key === '4') {
          e.preventDefault();
          void commitAndAdvance(4);
        }
      } else if (isDuePrompt && !failedCurrent && (e.key === 'h' || e.key === 'H')) {
        e.preventDefault();
        setFailedCurrent(true);
        setWrongMoveSan(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingFeedback, commitAndAdvance, isDuePrompt, failedCurrent]);

  const handleBoardMove = (uci: string, san: string) => {
    if (!isDuePrompt || !currentNode) return;

    if (uci === currentNode.uci) {
      playSound('correct');
      const durationMs = Date.now() - promptStartedAt.current;
      const rating: ReviewRating = failedCurrent ? 1 : 3;
      setWrongMoveSan(null);
      setPendingFeedback({
        node: currentNode,
        cardKey: nodeCardKey(currentNode),
        failed: failedCurrent,
        durationMs,
        selectedRating: rating,
      });
    } else {
      playSound('wrong');
      setFailedCurrent(true);
      setWrongMoveSan(san);
      setResetNonce((n) => n + 1);
    }
  };

  const handleHint = () => {
    if (!isDuePrompt) return;
    setFailedCurrent(true);
    setWrongMoveSan(null);
  };

  // Compute displayed FEN, lastMove, and hint/explanation arrows
  const { fen, lastMove, arrows, highlights } = useMemo(() => {
    if (!plan) {
      return { fen: START_FEN, lastMove: undefined, arrows: [] as Arrow[], highlights: [] };
    }

    if (pendingFeedback) {
      const n = pendingFeedback.node;
      return {
        fen: positionKeyToFen(n.positionKey),
        lastMove: [n.uci.slice(0, 2), n.uci.slice(2, 4)] as [string, string],
        arrows: n.arrows ?? [],
        highlights: n.highlights ?? [],
      };
    }

    if (!currentNode) {
      return { fen: START_FEN, lastMove: undefined, arrows: [] as Arrow[], highlights: [] };
    }

    // Before the currentNode is played: show parentPositionKey
    const prevNode = stepIndex > 0 ? plan.line[stepIndex - 1] : null;
    const hintArrows: Arrow[] =
      isDuePrompt && failedCurrent
        ? [
            {
              from: currentNode.uci.slice(0, 2),
              to: currentNode.uci.slice(2, 4),
              color: 'green',
            },
          ]
        : [];

    return {
      fen: positionKeyToFen(currentNode.parentPositionKey),
      lastMove: prevNode
        ? ([prevNode.uci.slice(0, 2), prevNode.uci.slice(2, 4)] as [string, string])
        : undefined,
      arrows: hintArrows,
      highlights: [],
    };
  }, [plan, currentNode, pendingFeedback, stepIndex, isDuePrompt, failedCurrent]);

  if (!plan) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-emerald-500/30 bg-zinc-900 p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <Sparkles className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-zinc-100">All Caught Up!</h3>
        <p className="mt-2 text-sm text-zinc-400">
          No due cards left in <span className="font-medium text-zinc-200">{repertoire.title}</span>.
          FSRS has scheduled your next reviews automatically.
        </p>
        {completedCount > 0 && (
          <p className="mt-2 text-xs font-medium text-emerald-400">
            Completed {completedCount} review{completedCount === 1 ? '' : 's'} this session.
          </p>
        )}
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={onSwitchToLesson}
            className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
          >
            Review in Lesson Mode
          </button>
          <button
            type="button"
            onClick={() => startNextLine()}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-800"
          >
            <RotateCcw className="h-4 w-4" />
            Refresh Queue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(320px,600px)_1fr]">
      <div className="flex flex-col items-center gap-3">
        <ChessBoard
          fen={fen}
          orientation={repertoire.color}
          interactive={isDuePrompt}
          lastMove={lastMove}
          arrows={arrows}
          highlights={highlights}
          resetNonce={resetNonce}
          onMove={handleBoardMove}
        />

        {/* Mode toggle bar */}
        <div className="flex w-full max-w-[600px] items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 py-2">
          <div className="flex items-center gap-1 rounded-lg bg-zinc-950 p-1">
            <button
              type="button"
              onClick={() => handleModeChange('line-walk')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                drillMode === 'line-walk'
                  ? 'bg-zinc-800 text-emerald-400'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <GitCommitHorizontal className="h-3.5 w-3.5" />
              Line-Walk
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('flashcard')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                drillMode === 'flashcard'
                  ? 'bg-zinc-800 text-emerald-400'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              Flashcard Jump
            </button>
          </div>

          <button
            type="button"
            onClick={handleHint}
            disabled={!isDuePrompt || failedCurrent}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-zinc-800 disabled:opacity-40"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            Hint
            <kbd className="rounded bg-zinc-800 px-1 text-[10px] text-zinc-400">H</kbd>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Status Card */}
        {pendingFeedback ? (
          <div
            className={`rounded-xl border p-5 ${
              pendingFeedback.failed
                ? 'border-amber-500/40 bg-amber-950/20'
                : 'border-emerald-500/40 bg-emerald-950/20'
            }`}
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className={`h-5 w-5 ${
                    pendingFeedback.failed ? 'text-amber-400' : 'text-emerald-400'
                  }`}
                />
                <span className="font-mono text-base font-bold text-zinc-100">
                  {pendingFeedback.node.san}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    pendingFeedback.failed
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {pendingFeedback.failed ? 'Rated Again' : 'Rated Good'}
                </span>
              </div>
              <span className="text-xs text-zinc-400">
                {(pendingFeedback.durationMs / 1000).toFixed(1)}s
              </span>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-zinc-200">
              {pendingFeedback.node.comment ?? 'Move played correctly.'}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 pt-3">
              {!pendingFeedback.failed ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-zinc-500">Override:</span>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => void commitAndAdvance(2)}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-amber-300 hover:border-amber-500 disabled:opacity-50"
                  >
                    Hard <kbd className="ml-1 rounded bg-zinc-800 px-1 text-[10px] text-zinc-400">2</kbd>
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => void commitAndAdvance(4)}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-sky-300 hover:border-sky-500 disabled:opacity-50"
                  >
                    Easy <kbd className="ml-1 rounded bg-zinc-800 px-1 text-[10px] text-zinc-400">4</kbd>
                  </button>
                </div>
              ) : (
                <span className="text-xs text-amber-300/80">
                  Will reappear shortly via FSRS
                </span>
              )}

              <button
                type="button"
                disabled={submitting}
                onClick={() => void commitAndAdvance()}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 disabled:opacity-50"
              >
                Continue
                <ArrowRight className="h-3.5 w-3.5" />
                <kbd className="ml-1 rounded bg-emerald-600/40 px-1 text-[10px]">Space</kbd>
              </button>
            </div>
          </div>
        ) : isDuePrompt && currentNode ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Your Turn — Move {Math.ceil(currentNode.ply / 2)}
              </span>
              <span className="text-xs text-zinc-500">
                {repertoire.color === 'w' ? 'White to play' : 'Black to play'}
              </span>
            </div>
            <p className="text-sm text-zinc-300">
              Find the repertoire move on the board.
            </p>

            {failedCurrent && (
              <div className="mt-4 rounded-lg border border-rose-500/40 bg-rose-950/25 p-3.5">
                <div className="mb-1 text-xs font-semibold text-rose-300">
                  {wrongMoveSan
                    ? `${wrongMoveSan} isn't the line here — play ${currentNode.san}`
                    : `Hint: play ${currentNode.san}`}
                </div>
                {currentNode.comment && (
                  <p className="text-xs leading-relaxed text-zinc-300">
                    {currentNode.comment}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Playing setup moves...
            </span>
            <p className="mt-1 text-sm text-zinc-500">
              Leading you into your next due position.
            </p>
          </div>
        )}

        {/* Session Info */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 text-xs text-zinc-400">
          <div className="flex items-center justify-between">
            <span>Session reviews completed</span>
            <span className="font-mono font-semibold text-zinc-200">{completedCount}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span>Auto-grading</span>
            <span className="text-zinc-300">1st try = Good · Mistake/Hint = Again</span>
          </div>
        </div>
      </div>
    </div>
  );
}
