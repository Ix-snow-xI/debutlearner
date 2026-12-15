import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  Search,
  Cpu,
  CheckCircle2,
  Lightbulb,
  ArrowRight,
  Trash2,
  ExternalLink,
  AlertTriangle,
  Sparkles,
  FileText,
  Flame,
  Volume2,
  VolumeX,
  Keyboard,
} from 'lucide-react';
import type {
  Arrow,
  BoardColor,
  CardRecord,
  Repertoire,
  RepertoireNode,
  ReviewRating,
} from '../../core/validation/schemas';
import { positionKeyToFen } from '../../core/chess/positionKey';
import { sanitizeGameUrl } from '../../core/validation/security';
import { isCardDue } from '../../core/scheduler/fsrs';
import {
  createPastedGame,
  fetchChessComGames,
  fetchLichessGames,
  type ImportedGame,
} from '../../core/games/gameFetcher';
import { findFirstBookDeviation } from '../../core/games/bookDeviation';
import {
  ScanCancelledError,
  scanGameForBlunders,
  StockfishWorkerEngine,
} from '../../core/engine/stockfishWorker';
import {
  deleteCard,
  recordCardReview,
  upsertMistakeCards,
} from '../../data/local/db';
import { playSound } from '../../core/sound';
import { ChessBoard } from '../../components/ChessBoard';

interface MistakesViewProps {
  mistakeCards: CardRecord[];
  repertoires: Repertoire[];
  allNodes: RepertoireNode[];
  streak?: number;
  muted?: boolean;
  onToggleMute?: () => void;
  onOpenShortcuts?: () => void;
  isOnline?: boolean;
}

type SubTab = 'drill' | 'scan';

const CHESSCOM_USER_STORAGE_KEY = 'chess-lab-chesscom-user';
const LICHESS_USER_STORAGE_KEY = 'chess-lab-lichess-user';

function readStoredUsername(key: string): string {
  try {
    return localStorage.getItem(key) ?? '';
  } catch {
    return '';
  }
}

function writeStoredUsername(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore storage errors in restricted contexts
  }
}

export function MistakesView({
  mistakeCards,
  repertoires,
  allNodes,
  streak = 0,
  muted = false,
  onToggleMute,
  onOpenShortcuts,
  isOnline = true,
}: MistakesViewProps) {
  const [subTab, setSubTab] = useState<SubTab>(mistakeCards.length > 0 ? 'drill' : 'scan');

  // Scanner state
  const [chessComUser, setChessComUser] = useState(() =>
    readStoredUsername(CHESSCOM_USER_STORAGE_KEY),
  );
  const [lichessUser, setLichessUser] = useState(() =>
    readStoredUsername(LICHESS_USER_STORAGE_KEY),
  );
  const [pastedPgn, setPastedPgn] = useState('');
  const [pastedColor, setPastedColor] = useState<BoardColor>('w');
  const [showPaste, setShowPaste] = useState(false);
  const [games, setGames] = useState<ImportedGame[]>([]);
  const [fetching, setFetching] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [scanningGameId, setScanningGameId] = useState<string | null>(null);
  const [scanProgress, setScanProgress] = useState<{ cur: number; total: number } | null>(null);
  const [lastScanSummary, setLastScanSummary] = useState<string | null>(null);
  const engineRef = useRef<StockfishWorkerEngine | null>(null);

  // Drill state
  const [forcedCardKey, setForcedCardKey] = useState<string | null>(null);
  const [failedCurrent, setFailedCurrent] = useState(false);
  const [wrongSan, setWrongSan] = useState<string | null>(null);
  const [resetNonce, setResetNonce] = useState(0);
  const [pendingCard, setPendingCard] = useState<{
    card: CardRecord;
    playedUci: string;
    playedSan: string;
    failed: boolean;
    durationMs: number;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const startedAtRef = useRef<number>(Date.now());
  const submittingRef = useRef(false);

  useEffect(() => {
    return () => {
      engineRef.current?.terminate();
      engineRef.current = null;
    };
  }, []);

  const dueCards = useMemo(() => {
    const now = new Date();
    return mistakeCards
      .filter((c) => isCardDue(c, now))
      .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime());
  }, [mistakeCards]);

  const sortedMistakeCards = useMemo(
    () =>
      mistakeCards
        .slice()
        .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime()),
    [mistakeCards],
  );

  const forcedCard = useMemo(
    () => (forcedCardKey ? mistakeCards.find((c) => c.cardKey === forcedCardKey) ?? null : null),
    [forcedCardKey, mistakeCards],
  );

  useEffect(() => {
    if (forcedCardKey && !forcedCard) {
      setForcedCardKey(null);
    }
  }, [forcedCardKey, forcedCard]);

  const activeCard = pendingCard?.card ?? forcedCard ?? dueCards[0] ?? null;

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, [activeCard?.cardKey]);

  const handleFetchChessCom = async () => {
    setFetching(true);
    setScanError(null);
    try {
      const list = await fetchChessComGames(chessComUser, 10);
      setGames(list);
      if (list.length === 0) setScanError(`No recent games found for "${chessComUser}".`);
    } catch (err) {
      setScanError(err instanceof Error ? err.message : 'Failed to fetch Chess.com games.');
    } finally {
      setFetching(false);
    }
  };

  const handleFetchLichess = async () => {
    setFetching(true);
    setScanError(null);
    try {
      const list = await fetchLichessGames(lichessUser, 10);
      setGames(list);
      if (list.length === 0) setScanError(`No recent games found for "${lichessUser}".`);
    } catch (err) {
      setScanError(err instanceof Error ? err.message : 'Failed to fetch Lichess games.');
    } finally {
      setFetching(false);
    }
  };

  const handleCancelScan = () => {
    engineRef.current?.terminate();
  };

  const handleScanGame = async (game: ImportedGame) => {
    engineRef.current?.terminate();
    setScanningGameId(game.id);
    setScanError(null);
    setLastScanSummary(null);
    setScanProgress({ cur: 0, total: 1 });

    const engine = new StockfishWorkerEngine();
    engineRef.current = engine;
    try {
      // 1. Opening-book deviation check against matching-color repertoires
      const matchingRepIds = new Set(
        repertoires.filter((r) => r.color === game.userColor).map((r) => r.id),
      );
      const matchingNodes = allNodes.filter((n) => matchingRepIds.has(n.repertoireId));
      const deviation = findFirstBookDeviation(game.pgn, game.userColor, matchingNodes);

      // 2. Stockfish WASM blunder scan (>=200cp drop, MultiPV=3)
      const blunders = await scanGameForBlunders(game, engine, {
        depth: 11,
        blunderThresholdCp: 200,
        acceptableGapCp: 50,
        maxFindings: 6,
        onProgress: (cur, total) => setScanProgress({ cur, total }),
      });

      const items = [
        ...(deviation
          ? [
              {
                positionKey: deviation.positionKey,
                expectedUci: deviation.expectedUci,
                acceptedUcis: [deviation.expectedUci],
                sourceMeta: {
                  color: game.userColor,
                  gameTitle: game.title,
                  gameUrl: game.url,
                  playedSan: deviation.playedSan,
                  bestSan: deviation.expectedSan,
                  evalDropCp: 0,
                  kind: 'book-deviation' as const,
                  note: deviation.note,
                  moveNumber: deviation.moveNumber,
                },
              },
            ]
          : []),
        ...blunders.map((b) => ({
          positionKey: b.positionKey,
          expectedUci: b.expectedUci,
          acceptedUcis: b.acceptedUcis,
          sourceMeta: {
            color: game.userColor,
            gameTitle: game.title,
            gameUrl: game.url,
            playedSan: b.playedSan,
            bestSan: b.bestSan,
            evalDropCp: b.evalDropCp,
            kind: 'blunder' as const,
            note: b.note,
            moveNumber: b.moveNumber,
          },
        })),
      ];

      const added = await upsertMistakeCards(items);
      const devText = deviation ? '1 book deviation, ' : '';
      setLastScanSummary(
        `Scanned "${game.title}": ${devText}${blunders.length} blunder${
          blunders.length === 1 ? '' : 's'
        } found (${added} new Mistake Card${added === 1 ? '' : 's'} added).`,
      );
    } catch (err) {
      if (err instanceof ScanCancelledError) {
        return;
      }
      setScanError(
        err instanceof Error ? `Scan failed: ${err.message}` : 'Stockfish scan failed.',
      );
    } finally {
      engine.terminate();
      if (engineRef.current === engine) {
        engineRef.current = null;
      }
      setScanningGameId(null);
      setScanProgress(null);
    }
  };

  const handleDrillMove = (uci: string, san: string) => {
    if (!activeCard || pendingCard) return;
    if (activeCard.acceptedUcis.includes(uci)) {
      playSound('correct');
      setWrongSan(null);
      setPendingCard({
        card: activeCard,
        playedUci: uci,
        playedSan: san,
        failed: failedCurrent,
        durationMs: Date.now() - startedAtRef.current,
      });
    } else {
      playSound('wrong');
      setFailedCurrent(true);
      setWrongSan(san);
      setResetNonce((n) => n + 1);
    }
  };

  const commitMistakeReview = async (overrideRating?: ReviewRating) => {
    if (!pendingCard || submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    try {
      const rating: ReviewRating = overrideRating ?? (pendingCard.failed ? 1 : 3);
      await recordCardReview(pendingCard.card.cardKey, rating, pendingCard.durationMs);
      setPendingCard(null);
      setForcedCardKey(null);
      setFailedCurrent(false);
      setWrongSan(null);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const handleDeleteMistakeCard = async (cardKey: string) => {
    if (forcedCardKey === cardKey) {
      setForcedCardKey(null);
    }
    if (pendingCard?.card.cardKey === cardKey) {
      setPendingCard(null);
    }
    setFailedCurrent(false);
    setWrongSan(null);
    await deleteCard(cardKey);
  };

  const handlePracticeCard = (cardKey: string) => {
    setForcedCardKey(cardKey);
    setPendingCard(null);
    setFailedCurrent(false);
    setWrongSan(null);
    setSubTab('drill');
  };

  useEffect(() => {
    if (subTab !== 'drill' || !activeCard) return;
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
      if (pendingCard) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          void commitMistakeReview();
        } else if (!pendingCard.failed && e.key === '2') {
          e.preventDefault();
          void commitMistakeReview(2);
        } else if (!pendingCard.failed && e.key === '3') {
          e.preventDefault();
          void commitMistakeReview(3);
        } else if (!pendingCard.failed && e.key === '4') {
          e.preventDefault();
          void commitMistakeReview(4);
        }
      } else if (!failedCurrent && (e.key === 'h' || e.key === 'H')) {
        e.preventDefault();
        setFailedCurrent(true);
        setWrongSan(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [subTab, activeCard, pendingCard, failedCurrent]);

  const drillOrientation: BoardColor = activeCard?.sourceMeta?.color ?? 'w';
  const { drillFen, drillLastMove } = useMemo(() => {
    if (!activeCard) return { drillFen: '', drillLastMove: undefined as [string, string] | undefined };
    const baseFen = positionKeyToFen(activeCard.positionKey);
    if (!pendingCard) return { drillFen: baseFen, drillLastMove: undefined };
    try {
      const chess = new Chess(baseFen);
      const from = pendingCard.playedUci.slice(0, 2);
      const to = pendingCard.playedUci.slice(2, 4);
      const promotion = pendingCard.playedUci[4] as 'q' | 'r' | 'b' | 'n' | undefined;
      chess.move({ from, to, promotion });
      return { drillFen: chess.fen(), drillLastMove: [from, to] as [string, string] };
    } catch {
      return { drillFen: baseFen, drillLastMove: undefined };
    }
  }, [activeCard, pendingCard]);
  const hintArrows: Arrow[] =
    activeCard && failedCurrent && !pendingCard
      ? [
          {
            from: activeCard.expectedUci.slice(0, 2),
            to: activeCard.expectedUci.slice(2, 4),
            color: 'green',
          },
        ]
      : [];

  const activeIsDue = activeCard ? isCardDue(activeCard) : false;
  const activeEvalDrop = activeCard
    ? `-${((activeCard.sourceMeta?.evalDropCp ?? 0) / 100).toFixed(1)}`
    : '0.0';
  const activeIsBookDev = activeCard?.sourceMeta?.kind === 'book-deviation';
  const revealBestMove = Boolean(pendingCard || failedCurrent);

  return (
    <div className="flex flex-1 flex-col">
      {/* Top Telemetry Bar (56px) */}
      <header className="flex min-h-14 shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-[#1E2633] bg-[#0D1118] px-4 py-2 lg:px-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="font-display text-sm font-bold uppercase tracking-wider text-slate-100">
            Personal Mistake Loop
          </h1>
          <span className="rounded border border-teal-500/30 bg-teal-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-400">
            Stockfish 19 WASM
          </span>
          {!isOnline && (
            <span className="rounded border border-amber-500/40 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
              Offline
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden items-center gap-1.5 font-mono text-xs tabular-nums md:flex">
            <div className="flex items-center gap-1.5 rounded border border-[#1E2633] bg-[#11161F] px-2 py-1 text-amber-400">
              <Flame className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider text-slate-500">Streak</span>
              <span className="font-bold">{streak}d</span>
            </div>
            <div className="flex items-center gap-1.5 rounded border border-[#1E2633] bg-[#11161F] px-2 py-1 text-teal-400">
              <span className="text-[10px] uppercase tracking-wider text-slate-500">Due</span>
              <span className="font-bold">{dueCards.length}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSubTab('drill')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              subTab === 'drill'
                ? 'bg-teal-400 text-[#0A0D12] hover:bg-teal-300'
                : 'border border-teal-500/50 bg-teal-500/15 text-teal-300 hover:bg-teal-500/25'
            }`}
          >
            Drill Mistakes ({dueCards.length} due)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('scan')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              subTab === 'scan'
                ? 'border-teal-500/60 bg-[#151B26] text-teal-300'
                : 'border-[#1E2633] bg-[#11161F] text-slate-200 hover:border-teal-500/40 hover:bg-[#151B26]'
            }`}
          >
            Scan Games
          </button>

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
        {subTab === 'scan' ? (
          <div className="mx-auto max-w-5xl space-y-4">
            {/* Fetch Bar */}
            <div className="grid grid-cols-1 gap-3 rounded-lg border border-[#1E2633] bg-[#11161F] p-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Chess.com Username</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chessComUser}
                    placeholder="Chess.com username"
                    onChange={(e) => {
                      const next = e.target.value;
                      setChessComUser(next);
                      writeStoredUsername(CHESSCOM_USER_STORAGE_KEY, next);
                    }}
                    className="flex-1 rounded-lg border border-[#1E2633] bg-[#0D1118] px-3 py-2 text-sm text-slate-100 focus:border-teal-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={fetching}
                    onClick={() => void handleFetchChessCom()}
                    className="flex items-center gap-1.5 rounded-lg bg-teal-400 px-3.5 py-2 text-xs font-semibold text-[#0A0D12] hover:bg-teal-300 disabled:opacity-50"
                  >
                    <Search className="h-3.5 w-3.5" />
                    Fetch
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Lichess Username</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={lichessUser}
                    placeholder="Lichess username"
                    onChange={(e) => {
                      const next = e.target.value;
                      setLichessUser(next);
                      writeStoredUsername(LICHESS_USER_STORAGE_KEY, next);
                    }}
                    className="flex-1 rounded-lg border border-[#1E2633] bg-[#0D1118] px-3 py-2 text-sm text-slate-100 focus:border-teal-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={fetching}
                    onClick={() => void handleFetchLichess()}
                    className="flex items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-500/15 px-3.5 py-2 text-xs font-semibold text-teal-300 hover:bg-teal-500/25 disabled:opacity-50"
                  >
                    <Search className="h-3.5 w-3.5" />
                    Fetch
                  </button>
                </div>
              </div>

              <div className="md:col-span-2">
                <button
                  type="button"
                  onClick={() => setShowPaste((v) => !v)}
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-200"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {showPaste ? 'Hide manual PGN paste' : 'Or paste a single game PGN'}
                </button>

                {showPaste && (
                  <div className="mt-3 space-y-2 rounded-lg border border-[#1E2633] bg-[#0D1118] p-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">You played:</span>
                      {(['w', 'b'] as const).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setPastedColor(c)}
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                            pastedColor === c
                              ? 'bg-teal-400 text-[#0A0D12]'
                              : 'border border-[#1E2633] bg-[#11161F] text-slate-400'
                          }`}
                        >
                          {c === 'w' ? 'White' : 'Black'}
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={4}
                      value={pastedPgn}
                      onChange={(e) => setPastedPgn(e.target.value)}
                      placeholder="Paste full game PGN here..."
                      className="w-full rounded-lg border border-[#1E2633] bg-[#11161F] p-2 font-mono text-xs text-slate-200 focus:border-teal-400 focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={!pastedPgn.trim() || Boolean(scanningGameId)}
                        onClick={() => void handleScanGame(createPastedGame(pastedPgn, pastedColor))}
                        className="flex items-center gap-1.5 rounded-lg bg-teal-400 px-3.5 py-1.5 text-xs font-semibold text-[#0A0D12] hover:bg-teal-300 disabled:opacity-50"
                      >
                        <Cpu className="h-3.5 w-3.5" />
                        {scanningGameId && !games.some((g) => g.id === scanningGameId)
                          ? `Scanning ${
                              scanProgress && scanProgress.total > 0
                                ? Math.round((scanProgress.cur / scanProgress.total) * 100)
                                : 0
                            }%...`
                          : 'Scan Pasted Game'}
                      </button>
                      {scanningGameId && (
                        <button
                          type="button"
                          onClick={handleCancelScan}
                          className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                        >
                          Cancel Scan
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {scanningGameId && (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-teal-500/30 bg-teal-950/20 px-4 py-2.5 text-xs text-teal-200">
                <span>
                  Scanning game with Stockfish 19 WASM (
                  {scanProgress && scanProgress.total > 0
                    ? `${Math.round((scanProgress.cur / scanProgress.total) * 100)}%`
                    : '0%'}
                  )...
                </span>
                <button
                  type="button"
                  onClick={handleCancelScan}
                  className="rounded-md border border-rose-500/40 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                >
                  Cancel Scan
                </button>
              </div>
            )}

            {scanError && (
              <div className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-950/25 p-3 text-xs text-rose-300">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{scanError}</span>
              </div>
            )}

            {lastScanSummary && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-teal-500/40 bg-teal-950/25 p-3.5 text-xs text-teal-200">
                <span>{lastScanSummary}</span>
                {dueCards.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSubTab('drill')}
                    className="rounded-lg bg-teal-400 px-3 py-1 font-semibold text-[#0A0D12] hover:bg-teal-300"
                  >
                    Drill Mistakes Now
                  </button>
                )}
              </div>
            )}

            {/* Fetched Games List */}
            {games.length > 0 && (
              <div className="space-y-2">
                <div className="font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Recent Games ({games.length})
                </div>
                {games.map((g) => {
                  const isScanning = scanningGameId === g.id;
                  const pct =
                    isScanning && scanProgress && scanProgress.total > 0
                      ? Math.round((scanProgress.cur / scanProgress.total) * 100)
                      : 0;

                  return (
                    <div
                      key={g.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#1E2633] bg-[#11161F] px-4 py-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-semibold text-slate-100">
                            {g.title}
                          </span>
                          <span className="rounded border border-[#1E2633] bg-[#0D1118] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-slate-400">
                            {g.source}
                          </span>
                          {g.timeClass && (
                            <span className="text-[11px] text-slate-500">{g.timeClass}</span>
                          )}
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
                          <span>Result: {g.result}</span>
                          <span>·</span>
                          <span>{g.playedAt.slice(0, 10)}</span>
                          {(() => {
                            const safeUrl = sanitizeGameUrl(g.url);
                            return (
                              safeUrl && (
                                <a
                                  href={safeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-0.5 text-teal-400 hover:underline"
                                >
                                  View <ExternalLink className="h-3 w-3" />
                                </a>
                              )
                            );
                          })()}
                        </div>
                      </div>

                      {isScanning ? (
                        <button
                          type="button"
                          onClick={handleCancelScan}
                          className="flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                        >
                          Cancel Scan ({pct}%)
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={Boolean(scanningGameId)}
                          onClick={() => void handleScanGame(g)}
                          className="flex items-center gap-1.5 rounded-lg border border-[#1E2633] bg-[#0D1118] px-3.5 py-2 text-xs font-semibold text-slate-100 hover:border-teal-500/50 hover:bg-teal-400 hover:text-[#0A0D12] disabled:opacity-50"
                        >
                          <Cpu className="h-3.5 w-3.5" />
                          Scan with Stockfish
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* 3-Column Main Workspace */
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-4 lg:grid-cols-[270px_minmax(340px,1fr)_320px] xl:grid-cols-[280px_minmax(420px,600px)_340px]">
            {/* Left Column: Saved Mistake Cards */}
            <section className="rounded-lg border border-[#1E2633] bg-[#11161F] p-3">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Saved Mistake Cards ({sortedMistakeCards.length})
                </span>
              </div>

              {sortedMistakeCards.length === 0 ? (
                <div className="rounded border border-dashed border-[#1E2633] bg-[#0D1118] px-2.5 py-4 text-center text-xs text-slate-500">
                  No saved mistake cards yet.
                </div>
              ) : (
                <div className="max-h-[620px] space-y-1.5 overflow-y-auto pr-0.5">
                  {sortedMistakeCards.map((card) => {
                    const dueNow = isCardDue(card);
                    const isActive = activeCard?.cardKey === card.cardKey;
                    const isBookDev = card.sourceMeta?.kind === 'book-deviation';
                    return (
                      <div
                        key={card.cardKey}
                        className={`rounded-md border p-2.5 text-xs transition ${
                          isActive
                            ? 'border-teal-500/50 bg-[#151B26]'
                            : 'border-[#1E2633] bg-[#0D1118] hover:border-slate-700 hover:bg-[#151B26]/80'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono text-xs font-semibold tabular-nums text-slate-100">
                            Move {card.sourceMeta?.moveNumber ?? '?'}:{' '}
                            <span className="text-rose-400">
                              {card.sourceMeta?.playedSan ?? '?'}
                            </span>{' '}
                            →{' '}
                            <span className="text-teal-400">
                              {card.sourceMeta?.bestSan ?? card.expectedUci}
                            </span>
                          </span>
                          <span
                            className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${
                              isBookDev
                                ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                                : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
                            }`}
                          >
                            {isBookDev ? 'Book Dev' : 'Blunder'}
                          </span>
                        </div>

                        <div className="mt-1 truncate text-[11px] text-slate-400">
                          {card.sourceMeta?.gameTitle ?? 'Saved Mistake'}
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[11px] font-medium ${
                              dueNow ? 'text-teal-400' : 'text-slate-500'
                            }`}
                          >
                            {dueNow
                              ? 'Due now'
                              : `Due ${new Date(card.due).toLocaleDateString()}`}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handlePracticeCard(card.cardKey)}
                              className="rounded border border-teal-500/40 bg-teal-500/15 px-2 py-0.5 text-[11px] font-semibold text-teal-300 hover:bg-teal-500/25"
                            >
                              Practice
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteMistakeCard(card.cardKey)}
                              className="rounded border border-[#1E2633] bg-[#11161F] px-2 py-0.5 text-[11px] font-medium text-slate-400 hover:border-rose-500/40 hover:text-rose-300"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Center Column: Board Stage */}
            <div className="flex flex-col items-center gap-3">
              {!activeCard ? (
                <div className="w-full max-w-[600px] rounded-lg border border-[#1E2633] bg-[#11161F] p-8 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-teal-500/30 bg-teal-500/15 text-teal-400">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-100">
                    {mistakeCards.length === 0 ? 'No Mistake Cards Yet' : 'All Mistake Cards Reviewed!'}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    {mistakeCards.length === 0
                      ? 'Fetch a recent game from Chess.com or Lichess and scan it with Stockfish to turn your blunders into FSRS cards.'
                      : `You have ${mistakeCards.length} saved mistake card${mistakeCards.length === 1 ? '' : 's'} scheduled for future review.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubTab('scan')}
                    className="mt-5 rounded-lg bg-teal-400 px-4 py-2 text-sm font-semibold text-[#0A0D12] hover:bg-teal-300"
                  >
                    Scan Recent Games
                  </button>
                </div>
              ) : (
                <>
                  {/* Header strip */}
                  <div className="flex w-full max-w-[600px] items-center justify-between gap-2 rounded-lg border border-[#1E2633] bg-[#11161F] px-3.5 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="shrink-0 font-mono text-xs font-bold tabular-nums text-slate-100">
                        Move {activeCard.sourceMeta?.moveNumber ?? '?'}
                      </span>
                      <span className="h-3.5 w-px bg-[#1E2633]" />
                      <span className="truncate text-xs font-medium text-slate-300">
                        {activeCard.sourceMeta?.gameTitle ?? 'Saved Mistake'}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                        activeIsBookDev
                          ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                          : 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                      }`}
                    >
                      {activeIsBookDev ? 'Book Deviation' : `Blunder (${activeEvalDrop})`}
                    </span>
                  </div>

                  {/* 8x8 Chessboard */}
                  <ChessBoard
                    fen={drillFen}
                    orientation={drillOrientation}
                    interactive={!pendingCard}
                    lastMove={drillLastMove}
                    arrows={hintArrows}
                    resetNonce={resetNonce}
                    onMove={handleDrillMove}
                  />

                  {/* Bottom bar */}
                  <div className="flex w-full max-w-[600px] items-center justify-between rounded-lg border border-[#1E2633] bg-[#11161F] px-3 py-2">
                    <button
                      type="button"
                      onClick={() => void handleDeleteMistakeCard(activeCard.cardKey)}
                      className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-400 hover:bg-[#151B26] hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove Card
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(pendingCard) || failedCurrent}
                      onClick={() => {
                        setFailedCurrent(true);
                        setWrongSan(null);
                      }}
                      className="flex items-center gap-1.5 rounded-lg border border-[#1E2633] bg-[#0D1118] px-3 py-1.5 text-xs font-medium text-amber-300 hover:border-amber-500/40 hover:bg-[#151B26] disabled:opacity-40"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      <kbd className="rounded bg-[#1E2633] px-1 font-mono text-[10px] text-slate-300">
                        H
                      </kbd>
                      Hint
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Right Column: Analysis & Engine Telemetry */}
            <div className="space-y-4">
              {activeCard ? (
                <>
                  {/* Top Card: BLUNDER REVIEW */}
                  <div className="rounded-lg border border-[#1E2633] bg-[#11161F] p-4">
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        BLUNDER REVIEW
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {drillOrientation === 'w' ? 'White to move' : 'Black to move'}
                      </span>
                    </div>

                    <h3 className="truncate text-sm font-semibold text-slate-100">
                      {activeCard.sourceMeta?.gameTitle ?? 'Saved Mistake'}
                    </h3>

                    {pendingCard ? (
                      <div className="mt-3 space-y-3 rounded-lg border border-teal-500/40 bg-teal-950/20 p-3.5">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-teal-400" />
                          <span className="font-mono text-sm font-bold text-slate-100">
                            {pendingCard.playedSan}
                          </span>
                          <span className="text-xs font-semibold text-teal-300">
                            {pendingCard.failed ? 'Rated Again' : 'Rated Good'}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-200">
                          {activeCard.sourceMeta?.note}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          {!pendingCard.failed && (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={submitting}
                                onClick={() => void commitMistakeReview(2)}
                                className="rounded-md border border-[#1E2633] bg-[#0D1118] px-2.5 py-1 text-xs font-medium text-amber-300 hover:border-amber-500/40 disabled:opacity-50"
                              >
                                Hard{' '}
                                <kbd className="ml-1 rounded bg-[#1E2633] px-1 font-mono text-[10px] text-slate-400">
                                  2
                                </kbd>
                              </button>
                              <button
                                type="button"
                                disabled={submitting}
                                onClick={() => void commitMistakeReview(4)}
                                className="rounded-md border border-[#1E2633] bg-[#0D1118] px-2.5 py-1 text-xs font-medium text-sky-300 hover:border-sky-500/40 disabled:opacity-50"
                              >
                                Easy{' '}
                                <kbd className="ml-1 rounded bg-[#1E2633] px-1 font-mono text-[10px] text-slate-400">
                                  4
                                </kbd>
                              </button>
                            </div>
                          )}
                          <button
                            type="button"
                            disabled={submitting}
                            onClick={() => void commitMistakeReview()}
                            className="flex items-center gap-1.5 rounded-lg bg-teal-400 px-3.5 py-1.5 text-xs font-semibold text-[#0A0D12] hover:bg-teal-300 disabled:opacity-50"
                          >
                            Next Card <ArrowRight className="h-3.5 w-3.5" />
                            <kbd className="ml-1 rounded bg-[#0A0D12]/20 px-1 font-mono text-[10px]">
                              Space
                            </kbd>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="mt-2 text-xs leading-relaxed text-slate-300">
                          In this game you played{' '}
                          <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-mono font-bold text-rose-300">
                            {activeCard.sourceMeta?.playedSan ?? '?'}
                          </span>
                          . Find a much better move for{' '}
                          {drillOrientation === 'w' ? 'White' : 'Black'}.
                        </p>

                        {failedCurrent && (
                          <div className="mt-3 rounded-lg border border-amber-500/40 bg-amber-950/25 p-2.5 text-xs text-amber-200">
                            {wrongSan
                              ? `${wrongSan} isn't strong enough here — try ${activeCard.sourceMeta?.bestSan ?? activeCard.expectedUci}.`
                              : `Hint: try ${activeCard.sourceMeta?.bestSan ?? activeCard.expectedUci}.`}
                          </div>
                        )}
                      </>
                    )}

                    {/* Side-by-side Played vs Best Move comparison boxes */}
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div className="rounded-md border border-rose-500/50 bg-rose-950/20 px-3 py-2">
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-rose-400">
                          Played
                        </div>
                        <div className="mt-0.5 font-mono text-sm font-bold text-rose-200">
                          {activeCard.sourceMeta?.playedSan ?? '?'}
                        </div>
                      </div>
                      <div className="rounded-md border border-teal-500/50 bg-teal-950/20 px-3 py-2">
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-teal-400">
                          Best Move
                        </div>
                        <div className="mt-0.5 font-mono text-sm font-bold text-teal-200">
                          {revealBestMove
                            ? activeCard.sourceMeta?.bestSan ?? activeCard.expectedUci
                            : '???'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Card: Stockfish 19 WASM Telemetry */}
                  <div className="rounded-lg border border-[#1E2633] bg-[#11161F] p-4">
                    <div className="mb-2.5 flex items-center justify-between">
                      <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Stockfish 19 WASM Telemetry
                      </span>
                      <Cpu className="h-3.5 w-3.5 text-teal-400" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 font-mono tabular-nums">
                      <div className="rounded-md border border-[#1E2633] bg-[#0D1118] px-2.5 py-2 text-center">
                        <div className="text-[10px] uppercase tracking-wider text-slate-500">
                          Eval drop
                        </div>
                        <div className="mt-0.5 text-xs font-bold text-rose-400">
                          {activeIsBookDev ? 'Book' : activeEvalDrop}
                        </div>
                      </div>
                      <div className="rounded-md border border-[#1E2633] bg-[#0D1118] px-2.5 py-2 text-center">
                        <div className="text-[10px] uppercase tracking-wider text-slate-500">
                          Depth
                        </div>
                        <div className="mt-0.5 text-xs font-bold text-slate-100">
                          {activeIsBookDev ? '—' : '11'}
                        </div>
                      </div>
                      <div className="rounded-md border border-[#1E2633] bg-[#0D1118] px-2.5 py-2 text-center">
                        <div className="text-[10px] uppercase tracking-wider text-slate-500">
                          FSRS
                        </div>
                        <div
                          className={`mt-0.5 text-xs font-bold ${
                            activeIsDue ? 'text-teal-400' : 'text-slate-300'
                          }`}
                        >
                          {activeIsDue
                            ? 'Due Now'
                            : new Date(activeCard.due).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="rounded-lg border border-[#1E2633] bg-[#11161F] p-4 text-xs text-slate-400">
                  <div className="mb-1.5 font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Stockfish 19 WASM Telemetry
                  </div>
                  Select a saved mistake card or scan a game to inspect blunder telemetry.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
