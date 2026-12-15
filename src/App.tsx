import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  Flame,
  Plus,
  Download,
  Upload,
  Trash2,
  BookOpen,
  BookMarked,
  Swords,
  AlertTriangle,
  Volume2,
  VolumeX,
  Crosshair,
  Keyboard,
  Menu,
  Puzzle,
  Sparkles,
  X,
} from 'lucide-react';
import { DEFAULT_STARTER_IDS } from './data/catalog';
import {
  db,
  deleteRepertoire,
  ensureSeeded,
  ensureStarterPuzzlesSeeded,
  exportBackupJson,
  importBackupJson,
  type ImportRepertoireOutput,
} from './data/local/db';
import { getRepertoireStats } from './core/chess/drillPlanner';
import { makePuzzleCardKey } from './core/puzzles/puzzlePack';
import { isCardDue } from './core/scheduler/fsrs';
import { isSoundMuted, setSoundMuted } from './core/sound';
import type { CardRecord, RepertoireNode } from './core/validation/schemas';
import { DrillView } from './features/openings/DrillView';
import { LessonView } from './features/openings/LessonView';
import { ImportPgnModal } from './features/openings/ImportPgnModal';
import { OpeningCatalogModal } from './features/openings/OpeningCatalogModal';
import { MistakesView } from './features/mistakes/MistakesView';
import { PuzzlesView } from './features/puzzles/PuzzlesView';

type Mode = 'drill' | 'lesson';
type Section = 'openings' | 'mistakes' | 'puzzles';

const WELCOME_DISMISSED_KEY = 'chess-lab:welcome-dismissed';

export function App() {
  const [section, setSection] = useState<Section>('openings');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>('lesson');
  const [showImport, setShowImport] = useState(false);
  const [showCatalog, setShowCatalog] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(() => {
    try {
      return localStorage.getItem(WELCOME_DISMISSED_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [seeded, setSeeded] = useState(false);
  const [muted, setMuted] = useState(() => isSoundMuted());
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [banner, setBanner] = useState<string | null>(null);
  const restoreInputRef = useRef<HTMLInputElement | null>(null);
  const pendingSelectIdRef = useRef<string | null>(null);

  useEffect(() => {
    void ensureSeeded().finally(() => setSeeded(true));
    void ensureStarterPuzzlesSeeded();
  }, []);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showShortcuts) {
          e.preventDefault();
          setShowShortcuts(false);
          return;
        }
        if (showImport) {
          e.preventDefault();
          setShowImport(false);
          return;
        }
        if (showCatalog) {
          e.preventDefault();
          setShowCatalog(false);
          return;
        }
        if (mobileMenuOpen) {
          e.preventDefault();
          setMobileMenuOpen(false);
          return;
        }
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
      if (e.key === '?') {
        e.preventDefault();
        setShowShortcuts((v) => !v);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setMuted((prev) => {
          const next = !prev;
          setSoundMuted(next);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showShortcuts, showImport, showCatalog, mobileMenuOpen]);

  const dismissWelcome = () => {
    setShowWelcome(false);
    try {
      localStorage.setItem(WELCOME_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  };

  const rawRepertoires = useLiveQuery(() => db.repertoires.toArray(), [], []);
  const repertoires = useMemo(
    () =>
      [...rawRepertoires].sort((a, b) => {
        const byCreated = a.createdAt.localeCompare(b.createdAt);
        if (byCreated !== 0) return byCreated;
        if (a.id === DEFAULT_STARTER_IDS[0]) return -1;
        if (b.id === DEFAULT_STARTER_IDS[0]) return 1;
        return a.id.localeCompare(b.id);
      }),
    [rawRepertoires],
  );
  const allNodes = useLiveQuery(() => db.nodes.toArray(), [], []);
  const allCards = useLiveQuery(() => db.cards.toArray(), [], []);
  const allPuzzles = useLiveQuery(() => db.puzzles.toArray(), [], []);
  const streakMeta = useLiveQuery(() => db.meta.get('streak'), [], undefined);

  useEffect(() => {
    if (repertoires.length === 0) {
      if (selectedId !== null) setSelectedId(null);
      return;
    }
    if (pendingSelectIdRef.current) {
      if (repertoires.some((r) => r.id === pendingSelectIdRef.current)) {
        pendingSelectIdRef.current = null;
      } else {
        return;
      }
    }
    if (!selectedId || !repertoires.some((r) => r.id === selectedId)) {
      setSelectedId(repertoires[0].id);
    }
  }, [repertoires, selectedId]);

  const inRepertoireIds = useMemo(
    () => new Set(repertoires.map((r) => r.id)),
    [repertoires],
  );

  const cardsByKey = useMemo(() => {
    const map = new Map<string, CardRecord>();
    for (const c of allCards) map.set(c.cardKey, c);
    return map;
  }, [allCards]);

  const nodesByRepertoire = useMemo(() => {
    const map = new Map<string, RepertoireNode[]>();
    for (const n of allNodes) {
      const list = map.get(n.repertoireId) ?? [];
      list.push(n);
      map.set(n.repertoireId, list);
    }
    return map;
  }, [allNodes]);

  const statsByRepertoire = useMemo(() => {
    const now = new Date();
    const map = new Map<string, ReturnType<typeof getRepertoireStats>>();
    for (const rep of repertoires) {
      map.set(rep.id, getRepertoireStats(nodesByRepertoire.get(rep.id) ?? [], cardsByKey, now));
    }
    return map;
  }, [repertoires, nodesByRepertoire, cardsByKey]);

  const mistakeCards = useMemo(
    () => allCards.filter((c) => c.cardKind === 'mistake'),
    [allCards],
  );

  const dueMistakes = useMemo(() => {
    const now = new Date();
    return mistakeCards.filter((c) => isCardDue(c, now)).length;
  }, [mistakeCards]);

  const activePuzzleKeys = useMemo(
    () => new Set(allPuzzles.map((p) => makePuzzleCardKey(p))),
    [allPuzzles],
  );

  const duePuzzles = useMemo(() => {
    const now = new Date();
    return allCards.filter(
      (c) => c.cardKind === 'puzzle' && activePuzzleKeys.has(c.cardKey) && isCardDue(c, now),
    ).length;
  }, [allCards, activePuzzleKeys]);

  const totalDue = useMemo(() => {
    let sum = dueMistakes + duePuzzles;
    for (const s of statsByRepertoire.values()) sum += s.dueCards;
    return sum;
  }, [statsByRepertoire, dueMistakes, duePuzzles]);

  const selectedRepertoire = repertoires.find((r) => r.id === selectedId) ?? null;
  const selectedNodes = selectedId ? nodesByRepertoire.get(selectedId) ?? [] : [];
  const streak = Number(streakMeta?.value ?? '0');

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
  };

  const handleImported = (result: ImportRepertoireOutput) => {
    setShowImport(false);
    pendingSelectIdRef.current = result.repertoire.id;
    setSelectedId(result.repertoire.id);
    setMode('lesson');
    const conflictNote =
      result.conflicts.length > 0
        ? ` (${result.conflicts.length} repertoire conflict${result.conflicts.length === 1 ? '' : 's'} detected)`
        : '';
    setBanner(
      `Imported "${result.repertoire.title}": ${result.nodeCount} moves, ${result.newCardCount} new FSRS cards${conflictNote}.`,
    );
  };

  const handleCatalogAdded = (result: ImportRepertoireOutput) => {
    if (!selectedId) {
      pendingSelectIdRef.current = result.repertoire.id;
      setSelectedId(result.repertoire.id);
    }
    setBanner(
      `Added "${result.repertoire.title}": ${result.nodeCount} moves, ${result.newCardCount} new FSRS cards.`,
    );
  };

  const handleCatalogBulkAdded = (results: ImportRepertoireOutput[]) => {
    if (results.length === 0) return;
    if (!selectedId) {
      pendingSelectIdRef.current = results[0].repertoire.id;
      setSelectedId(results[0].repertoire.id);
    }
    const totalMoves = results.reduce((sum, r) => sum + r.nodeCount, 0);
    const totalCards = results.reduce((sum, r) => sum + r.newCardCount, 0);
    setBanner(
      `Added ${results.length} opening${results.length === 1 ? '' : 's'}: ${totalMoves} moves, ${totalCards} new FSRS cards.`,
    );
  };

  const handleCatalogSynced = (result: ImportRepertoireOutput) => {
    setBanner(
      `Synced "${result.repertoire.title}": ${result.nodeCount} moves, ${result.newCardCount} new FSRS cards (existing progress preserved).`,
    );
  };

  const handleCatalogRemoved = (repertoireId: string) => {
    if (repertoireId === selectedId) {
      const fallback = repertoires.find((r) => r.id !== repertoireId);
      setSelectedId(fallback?.id ?? null);
    }
  };

  const handleOpenFromCatalog = (repertoireId: string) => {
    setShowCatalog(false);
    setSection('openings');
    setSelectedId(repertoireId);
  };

  const handleExportBackup = async () => {
    const json = await exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chess-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRestoreBackup = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importBackupJson(text);
      pendingSelectIdRef.current = null;
      setSelectedId(null);
      setBanner('Backup restored successfully.');
    } catch (err) {
      setBanner(err instanceof Error ? `Restore failed: ${err.message}` : 'Restore failed.');
    } finally {
      e.target.value = '';
    }
  };

  const selectedRepertoireStats = selectedRepertoire
    ? statsByRepertoire.get(selectedRepertoire.id)
    : undefined;
  const selectedUpToDate = selectedRepertoireStats
    ? selectedRepertoireStats.totalCards - selectedRepertoireStats.dueCards
    : 0;
  const selectedPct =
    selectedRepertoireStats && selectedRepertoireStats.totalCards > 0
      ? Math.round((selectedUpToDate / selectedRepertoireStats.totalCards) * 100)
      : 0;
  const selectedVariationCount = useMemo(() => {
    if (selectedNodes.length === 0) return 0;
    const parentIds = new Set(selectedNodes.map((n) => n.parentId).filter(Boolean));
    return selectedNodes.filter((n) => !parentIds.has(n.id)).length;
  }, [selectedNodes]);

  const renderRepertoireQueue = (compact = false) => (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Openings Queue
        </span>
        <button
          type="button"
          onClick={() => {
            setShowImport(true);
            setMobileMenuOpen(false);
          }}
          className="inline-flex items-center gap-1 rounded border border-[#1E2633] bg-[#0D1118] px-1.5 py-0.5 text-[11px] font-medium text-teal-400 hover:border-teal-500/50 hover:bg-[#151B26]"
        >
          <Plus className="h-3 w-3" />
          Import
        </button>
      </div>

      {seeded && repertoires.length === 0 && (
        <div className="rounded-lg border border-dashed border-[#1E2633] bg-[#0D1118] px-3 py-4 text-center text-xs text-slate-500">
          No openings in your repertoire yet.
        </div>
      )}

      <div className="space-y-1.5">
        {repertoires.map((rep) => {
          const stats = statsByRepertoire.get(rep.id);
          const upToDate = stats ? stats.totalCards - stats.dueCards : 0;
          const pct =
            stats && stats.totalCards > 0
              ? Math.round((upToDate / stats.totalCards) * 100)
              : 0;
          const active = section === 'openings' && rep.id === selectedId;

          return (
            <div
              key={rep.id}
              onClick={() => {
                setSection('openings');
                setSelectedId(rep.id);
                setMobileMenuOpen(false);
              }}
              className={`group cursor-pointer rounded-lg border transition ${
                compact ? 'p-2.5' : 'p-3'
              } ${
                active
                  ? 'border-teal-500/60 bg-[#151B26]'
                  : 'border-[#1E2633] bg-[#0D1118] hover:border-slate-700 hover:bg-[#151B26]/80'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span
                    className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full border ${
                      rep.color === 'w'
                        ? 'border-slate-300 bg-slate-100'
                        : 'border-slate-600 bg-slate-950'
                    }`}
                  />
                  <span className="truncate text-xs font-semibold text-slate-100">
                    {rep.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (rep.id === selectedId) {
                      const fallback = repertoires.find((r) => r.id !== rep.id);
                      setSelectedId(fallback?.id ?? null);
                    }
                    void deleteRepertoire(rep.id);
                  }}
                  className="rounded p-0.5 text-slate-600 opacity-0 hover:bg-[#1E2633] hover:text-rose-400 group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100"
                  title="Delete opening"
                  aria-label="Delete opening"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>

              {stats && (
                <div className="mt-2">
                  <div className="mb-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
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

      {!compact && selectedRepertoire && selectedRepertoireStats && (
        <div className="border-t border-[#1E2633] pt-3">
          <div className="mb-1.5 flex items-center justify-between text-[11px]">
            <span className="font-display font-semibold uppercase tracking-wider text-slate-400">
              Repertoire Lines
            </span>
            <span className="font-mono font-semibold tabular-nums text-teal-400">
              {selectedUpToDate}/{selectedRepertoireStats.totalCards} ({selectedPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1E2633]">
            <div
              className="h-full rounded-full bg-teal-400 transition-all"
              style={{ width: `${selectedPct}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] tabular-nums text-slate-400">
            <span>
              {selectedVariationCount} {selectedVariationCount === 1 ? 'variation' : 'variations'}
            </span>
            <span>{selectedNodes.length} moves</span>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0D12] text-slate-100 md:flex-row">
      {/* Mobile Header */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[#1E2633] bg-[#0D1118] px-4 md:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-lg border border-[#1E2633] bg-[#11161F] p-2 text-slate-200 hover:bg-[#151B26]"
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold uppercase tracking-wider text-slate-100">
                Chess Lab
              </span>
              {!isOnline && (
                <span className="rounded border border-amber-500/40 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                  Offline
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 font-mono text-xs tabular-nums">
          <span className="rounded border border-teal-500/30 bg-teal-500/10 px-2 py-0.5 font-semibold text-teal-400">
            {totalDue} due
          </span>
          <div className="flex items-center gap-1 rounded border border-[#1E2633] bg-[#11161F] px-2 py-0.5 font-semibold text-amber-400">
            <Flame className="h-3 w-3" />
            {streak}d
          </div>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/75 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Icon Rail (64px on desktop, drawer on mobile) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-[#1E2633] bg-[#0D1118] transition-transform duration-200 md:static md:z-auto md:w-16 md:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Mobile drawer header */}
        <div className="flex items-center justify-between border-b border-[#1E2633] px-4 py-3 md:hidden">
          <span className="font-display text-sm font-bold uppercase tracking-wider text-slate-100">
            Chess Lab
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded border border-[#1E2633] bg-[#11161F] p-1.5 text-slate-400 hover:text-slate-100"
            aria-label="Close menu"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Top Nav Icons */}
        <nav aria-label="Primary navigation" className="flex flex-1 flex-col gap-1.5 p-2.5">
          <button
            type="button"
            onClick={() => {
              setSection('puzzles');
              setMobileMenuOpen(false);
            }}
            title="Puzzles"
            aria-label="Puzzles"
            className={`relative flex items-center gap-3 rounded-lg border px-2.5 py-2.5 transition md:justify-center md:px-0 ${
              section === 'puzzles'
                ? 'border-teal-500/60 bg-teal-500/10 text-teal-400'
                : 'border-transparent text-slate-400 hover:border-[#1E2633] hover:bg-[#11161F] hover:text-slate-100'
            }`}
          >
            <Puzzle className="h-5 w-5 shrink-0" />
            <span className="text-xs font-semibold md:hidden">Puzzles</span>
            {duePuzzles > 0 && (
              <span className="ml-auto rounded bg-teal-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums text-teal-300 md:absolute md:-right-1 md:-top-1 md:ml-0 md:border md:border-[#0D1118] md:bg-teal-500 md:px-1 md:py-0 md:text-[9px] md:text-[#0A0D12]">
                {duePuzzles}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setSection('mistakes');
              setMobileMenuOpen(false);
            }}
            title="My Mistakes"
            aria-label="My Mistakes"
            className={`relative flex items-center gap-3 rounded-lg border px-2.5 py-2.5 transition md:justify-center md:px-0 ${
              section === 'mistakes'
                ? 'border-teal-500/60 bg-teal-500/10 text-teal-400'
                : 'border-transparent text-slate-400 hover:border-[#1E2633] hover:bg-[#11161F] hover:text-slate-100'
            }`}
          >
            <Crosshair className="h-5 w-5 shrink-0" />
            <span className="text-xs font-semibold md:hidden">My Mistakes</span>
            {dueMistakes > 0 && (
              <span className="ml-auto rounded bg-rose-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums text-rose-300 md:absolute md:-right-1 md:-top-1 md:ml-0 md:border md:border-[#0D1118] md:bg-rose-500 md:px-1 md:py-0 md:text-[9px] md:text-white">
                {dueMistakes}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setSection('openings');
              setMobileMenuOpen(false);
            }}
            title="Openings"
            aria-label="Openings"
            className={`relative flex items-center gap-3 rounded-lg border px-2.5 py-2.5 transition md:justify-center md:px-0 ${
              section === 'openings'
                ? 'border-teal-500/60 bg-teal-500/10 text-teal-400'
                : 'border-transparent text-slate-400 hover:border-[#1E2633] hover:bg-[#11161F] hover:text-slate-100'
            }`}
          >
            <BookOpen className="h-5 w-5 shrink-0" />
            <span className="text-xs font-semibold md:hidden">Openings</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowCatalog(true);
              setMobileMenuOpen(false);
            }}
            title="Library"
            aria-label="Library"
            className="flex items-center gap-3 rounded-lg border border-transparent px-2.5 py-2.5 text-slate-400 transition hover:border-[#1E2633] hover:bg-[#11161F] hover:text-slate-100 md:justify-center md:px-0"
          >
            <BookMarked className="h-5 w-5 shrink-0" />
            <span className="text-xs font-semibold md:hidden">Library</span>
          </button>

          {/* Mobile-only Repertoire Queue inside drawer */}
          <div className="mt-3 flex-1 overflow-y-auto border-t border-[#1E2633] pt-3 md:hidden">
            {renderRepertoireQueue(true)}
          </div>
        </nav>

        {/* Bottom Pinned: Offline badge + Backup / Restore */}
        <div className="flex flex-col gap-1.5 border-t border-[#1E2633] p-2.5">
          {!isOnline && (
            <span className="rounded border border-amber-500/40 bg-amber-500/15 px-1 py-0.5 text-center font-mono text-[9px] font-semibold text-amber-300">
              Offline
            </span>
          )}
          <button
            type="button"
            onClick={() => void handleExportBackup()}
            title="Backup"
            aria-label="Backup"
            className="flex items-center gap-3 rounded-lg border border-[#1E2633] bg-[#11161F] px-2.5 py-2 text-slate-300 hover:border-slate-700 hover:bg-[#151B26] md:justify-center md:px-0"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span className="text-xs font-medium md:hidden">Backup</span>
          </button>
          <button
            type="button"
            onClick={() => restoreInputRef.current?.click()}
            title="Restore"
            aria-label="Restore"
            className="flex items-center gap-3 rounded-lg border border-[#1E2633] bg-[#11161F] px-2.5 py-2 text-slate-300 hover:border-slate-700 hover:bg-[#151B26] md:justify-center md:px-0"
          >
            <Upload className="h-4 w-4 shrink-0" />
            <span className="text-xs font-medium md:hidden">Restore</span>
          </button>
          <input
            ref={restoreInputRef}
            type="file"
            accept=".json"
            onChange={(e) => void handleRestoreBackup(e)}
            className="hidden"
          />
        </div>
      </aside>

      {/* Main Stage (Top Telemetry Bar + Workspace) */}
      <main className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-[#0A0D12]">
        {section === 'puzzles' ? (
          <PuzzlesView
            repertoires={repertoires}
            statsByRepertoire={statsByRepertoire}
            selectedRepertoireId={selectedId}
            onSelectRepertoire={(repId) => {
              setSelectedId(repId);
              setSection('openings');
            }}
            onDeleteRepertoire={(repId) => {
              if (repId === selectedId) {
                const fallback = repertoires.find((r) => r.id !== repId);
                setSelectedId(fallback?.id ?? null);
              }
              void deleteRepertoire(repId);
            }}
            onOpenImport={() => setShowImport(true)}
            streak={streak}
            totalDue={totalDue}
            muted={muted}
            onToggleMute={toggleMute}
            onOpenShortcuts={() => setShowShortcuts(true)}
            isOnline={isOnline}
          />
        ) : section === 'mistakes' ? (
          <MistakesView
            mistakeCards={mistakeCards}
            repertoires={repertoires}
            allNodes={allNodes}
            streak={streak}
            muted={muted}
            onToggleMute={toggleMute}
            onOpenShortcuts={() => setShowShortcuts(true)}
            isOnline={isOnline}
          />
        ) : (
          <>
            {/* Top Telemetry Bar (56px) */}
            <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[#1E2633] bg-[#0D1118] px-4 lg:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-sm font-bold uppercase tracking-wider text-slate-100">
                    Chess Lab
                  </h1>
                  <span className="rounded border border-teal-500/30 bg-teal-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-400">
                    FSRS v4
                  </span>
                  {!isOnline && (
                    <span className="rounded border border-amber-500/40 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                      Offline
                    </span>
                  )}
                </div>

                {section === 'openings' && selectedRepertoire && (
                  <>
                    <span className="hidden h-4 w-px bg-[#1E2633] sm:inline-block" />
                    <h2 className="hidden truncate font-display text-sm font-semibold text-slate-100 sm:block">
                      {selectedRepertoire.title}
                    </h2>
                    <span className="hidden items-center gap-1.5 rounded-full border border-[#1E2633] bg-[#11161F] px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-300 md:inline-flex">
                      <span
                        className={`inline-block h-2 w-2 rounded-full border ${
                          selectedRepertoire.color === 'w'
                            ? 'border-slate-300 bg-slate-100'
                            : 'border-slate-600 bg-slate-950'
                        }`}
                      />
                      {selectedRepertoire.color === 'w' ? 'White Repertoire' : 'Black Repertoire'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowCatalog(true)}
                      className="hidden items-center gap-1.5 rounded-lg border border-[#1E2633] bg-[#11161F] px-2.5 py-1 text-xs font-semibold text-slate-200 hover:border-teal-500/50 hover:bg-[#151B26] lg:inline-flex"
                    >
                      <BookMarked className="h-3.5 w-3.5 text-teal-400" />
                      Library
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowImport(true)}
                      className="hidden items-center gap-1.5 rounded-lg border border-[#1E2633] bg-[#11161F] px-2.5 py-1 text-xs font-semibold text-slate-200 hover:border-teal-500/50 hover:bg-[#151B26] sm:inline-flex"
                    >
                      <Plus className="h-3.5 w-3.5 text-teal-400" />
                      Import PGN
                    </button>
                  </>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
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

                {section === 'openings' && selectedRepertoire && (
                  <div className="flex items-center gap-0.5 rounded-lg border border-[#1E2633] bg-[#11161F] p-0.5">
                    <button
                      type="button"
                      onClick={() => setMode('drill')}
                      className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                        mode === 'drill'
                          ? 'bg-teal-400 text-[#0A0D12]'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      <Swords className="h-3.5 w-3.5" />
                      Drill (FSRS)
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('lesson')}
                      className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                        mode === 'lesson'
                          ? 'bg-teal-400 text-[#0A0D12]'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Learn
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={toggleMute}
                  className="rounded-lg border border-[#1E2633] bg-[#11161F] p-1.5 text-slate-400 hover:border-slate-700 hover:text-slate-100"
                  title={muted ? 'Unmute sounds (M)' : 'Mute sounds (M)'}
                  aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
                >
                  {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setShowShortcuts(true)}
                  className="rounded-lg border border-[#1E2633] bg-[#11161F] p-1.5 text-slate-400 hover:border-slate-700 hover:text-slate-100"
                  title="Keyboard shortcuts (?)"
                  aria-label="Keyboard shortcuts"
                >
                  <Keyboard className="h-3.5 w-3.5" />
                </button>
              </div>
            </header>

            <div className="flex-1 p-4 lg:p-5">
              {showWelcome && (
                <div className="mx-auto mb-4 flex max-w-7xl flex-wrap items-center justify-between gap-2 rounded-lg border border-teal-500/30 bg-[#11161F] px-3.5 py-2 text-xs">
                  <div className="flex min-w-0 items-center gap-2 text-slate-300">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                    <span>
                      <strong className="text-slate-100">Welcome!</strong> Everything runs locally —
                      learn lines below, drill with FSRS, or scan games with Stockfish.
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        dismissWelcome();
                        setShowCatalog(true);
                      }}
                      className="rounded border border-[#1E2633] bg-[#0D1118] px-2 py-1 text-[11px] font-semibold text-slate-200 hover:border-teal-500/60 hover:text-teal-300"
                    >
                      50 Openings
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        dismissWelcome();
                        setSection('openings');
                        setMode('drill');
                      }}
                      className="rounded border border-[#1E2633] bg-[#0D1118] px-2 py-1 text-[11px] font-semibold text-slate-200 hover:border-teal-500/60 hover:text-teal-300"
                    >
                      Try Drill
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        dismissWelcome();
                        setSection('mistakes');
                      }}
                      className="rounded border border-[#1E2633] bg-[#0D1118] px-2 py-1 text-[11px] font-semibold text-slate-200 hover:border-rose-500/60 hover:text-rose-300"
                    >
                      Scan Games
                    </button>
                    <button
                      type="button"
                      onClick={dismissWelcome}
                      className="rounded p-1 text-slate-500 hover:bg-[#151B26] hover:text-slate-200"
                      aria-label="Dismiss welcome"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {banner && (
                <div className="mx-auto mb-4 flex max-w-7xl items-center justify-between rounded-lg border border-teal-500/30 bg-[#11161F] px-4 py-2.5 text-xs text-teal-200">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-teal-400" />
                    <span>{banner}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBanner(null)}
                    className="font-semibold text-teal-400 hover:underline"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {selectedRepertoire ? (
                <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-4 lg:grid-cols-[270px_1fr] xl:grid-cols-[280px_1fr]">
                  <div className="hidden rounded-lg border border-[#1E2633] bg-[#11161F] p-3 lg:block">
                    {renderRepertoireQueue(false)}
                  </div>
                  <div className="min-w-0">
                    {mode === 'drill' ? (
                      <DrillView
                        repertoire={selectedRepertoire}
                        nodes={selectedNodes}
                        cardsByKey={cardsByKey}
                        onSwitchToLesson={() => setMode('lesson')}
                      />
                    ) : (
                      <LessonView repertoire={selectedRepertoire} nodes={selectedNodes} />
                    )}
                  </div>
                </div>
              ) : seeded && repertoires.length === 0 ? (
                <div className="mx-auto flex h-full max-w-md flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-400">
                    <BookMarked className="h-6 w-6" />
                  </div>
                  <h2 className="font-display text-lg font-semibold text-slate-100">
                    Your repertoire is empty
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-400">
                    Add popular openings from the curated library or import your own PGN to start
                    drilling.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowCatalog(true)}
                      className="inline-flex items-center gap-2 rounded-lg bg-teal-400 px-4 py-2 text-sm font-semibold text-[#0A0D12] hover:bg-teal-300"
                    >
                      <BookMarked className="h-4 w-4" />
                      Browse Opening Library
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowImport(true)}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#1E2633] bg-[#11161F] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#151B26]"
                    >
                      <Plus className="h-4 w-4" />
                      Import PGN
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center py-16 text-sm text-slate-500">
                  Loading openings...
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {showImport && (
        <ImportPgnModal onClose={() => setShowImport(false)} onImported={handleImported} />
      )}

      {showCatalog && (
        <OpeningCatalogModal
          inRepertoireIds={inRepertoireIds}
          onClose={() => setShowCatalog(false)}
          onAdded={handleCatalogAdded}
          onBulkAdded={handleCatalogBulkAdded}
          onSynced={handleCatalogSynced}
          onRemoved={handleCatalogRemoved}
          onOpenOpening={handleOpenFromCatalog}
        />
      )}

      {showShortcuts && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setShowShortcuts(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard Shortcuts"
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#1E2633] bg-[#11161F] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#1E2633] pb-3">
              <div className="flex items-center gap-2">
                <Keyboard className="h-4 w-4 text-teal-400" />
                <h3 className="font-display text-sm font-bold text-slate-100">
                  Keyboard Shortcuts
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowShortcuts(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-[#151B26] hover:text-slate-100"
                aria-label="Close shortcuts"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              {[
                [
                  'Global',
                  [
                    ['?', 'Toggle shortcuts help'],
                    ['M', 'Mute / unmute sounds'],
                    ['Esc', 'Close modal / cancel edit'],
                  ],
                ],
                [
                  'Puzzles, Drill & Mistakes',
                  [
                    ['H', 'Show hint arrow'],
                    ['Space', 'Show solution / continue'],
                    ['Enter', 'Next puzzle / card'],
                    ['2 / 3 / 4', 'Rate Hard / Good / Easy'],
                  ],
                ],
                [
                  'Learn Mode',
                  [
                    ['← / →', 'Previous / next move'],
                    ['Home', 'Jump to start position'],
                    ['E', 'Edit current move note'],
                  ],
                ],
              ].map(([group, rows]) => (
                <div key={group as string}>
                  <div className="mb-1.5 font-display text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {group as string}
                  </div>
                  <div className="space-y-1">
                    {(rows as [string, string][]).map(([key, label]) => (
                      <div key={key} className="flex items-center justify-between py-0.5">
                        <span className="text-slate-300">{label}</span>
                        <kbd className="rounded border border-[#1E2633] bg-[#0D1118] px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-slate-200">
                          {key}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
