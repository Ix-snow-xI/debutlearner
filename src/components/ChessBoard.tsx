import { useCallback, useEffect, useRef, useState } from 'react';
import { Chessground } from 'chessground';
import type { Api } from 'chessground/api';
import type { Config } from 'chessground/config';
import type { Key } from 'chessground/types';
import type { DrawShape } from 'chessground/draw';
import { Chess, type Square } from 'chess.js';
import type { Arrow, BoardColor, Highlight } from '../core/validation/schemas';

export interface ChessBoardProps {
  fen: string;
  orientation: BoardColor;
  interactive?: boolean;
  lastMove?: [string, string];
  arrows?: Arrow[];
  highlights?: Highlight[];
  resetNonce?: number;
  onMove?: (uci: string, san: string) => void;
}

type PromotionPiece = 'q' | 'r' | 'b' | 'n';

interface PendingPromotion {
  orig: string;
  dest: string;
  color: BoardColor;
  options: PromotionPiece[];
}

function computeDests(fen: string): Map<Key, Key[]> {
  const dests = new Map<Key, Key[]>();
  const chess = new Chess(fen);
  for (const move of chess.moves({ verbose: true })) {
    const from = move.from as Key;
    const to = move.to as Key;
    const list = dests.get(from) ?? [];
    list.push(to);
    dests.set(from, list);
  }
  return dests;
}

export function ChessBoard({
  fen,
  orientation,
  interactive = false,
  lastMove,
  arrows = [],
  highlights = [],
  resetNonce = 0,
  onMove,
}: ChessBoardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<Api | null>(null);
  const onMoveRef = useRef(onMove);
  const fenRef = useRef(fen);
  const [pendingPromotion, setPendingPromotion] = useState<PendingPromotion | null>(null);
  const pendingPromotionRef = useRef<PendingPromotion | null>(null);
  const [localResetNonce, setLocalResetNonce] = useState(0);

  onMoveRef.current = onMove;
  fenRef.current = fen;
  pendingPromotionRef.current = pendingPromotion;

  const cancelPromotion = useCallback(() => {
    pendingPromotionRef.current = null;
    setPendingPromotion(null);
    setLocalResetNonce((n) => n + 1);
  }, []);

  const confirmPromotion = useCallback((piece: PromotionPiece) => {
    const pending = pendingPromotionRef.current;
    if (!pending) return;
    pendingPromotionRef.current = null;
    setPendingPromotion(null);
    const current = new Chess(fenRef.current);
    const result = current.move({
      from: pending.orig,
      to: pending.dest,
      promotion: piece,
    });
    if (result && onMoveRef.current) {
      const uci = `${result.from}${result.to}${result.promotion ?? ''}`;
      onMoveRef.current(uci, result.san);
    } else {
      setLocalResetNonce((n) => n + 1);
    }
  }, []);

  useEffect(() => {
    setPendingPromotion(null);
  }, [fen, interactive]);

  useEffect(() => {
    if (!pendingPromotion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        cancelPromotion();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [pendingPromotion, cancelPromotion]);

  useEffect(() => {
    if (!containerRef.current) return;
    const api = Chessground(containerRef.current, {
      fen,
      orientation: orientation === 'w' ? 'white' : 'black',
      animation: { enabled: true, duration: 180 },
      highlight: { lastMove: true, check: true },
      drawable: { enabled: true, visible: true },
    });
    apiRef.current = api;
    return () => {
      api.destroy();
      apiRef.current = null;
    };
    // Initialize once; subsequent updates go through api.set(...)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;

    const chess = new Chess(fen);
    const turnColor = chess.turn() === 'w' ? 'white' : 'black';
    const dests = interactive ? computeDests(fen) : new Map<Key, Key[]>();

    const autoShapes: DrawShape[] = [
      ...arrows.map((a) => ({
        orig: a.from as Key,
        dest: a.to as Key,
        brush: a.color,
      })),
      ...highlights.map((h) => ({
        orig: h.square as Key,
        brush: h.color,
      })),
    ];

    const config: Config = {
      fen,
      orientation: orientation === 'w' ? 'white' : 'black',
      turnColor,
      lastMove: lastMove ? [lastMove[0] as Key, lastMove[1] as Key] : undefined,
      check: chess.isCheck(),
      movable: {
        free: false,
        color: interactive ? turnColor : undefined,
        dests,
        showDests: interactive,
        events: {
          after: (orig, dest) => {
            const current = new Chess(fenRef.current);
            const candidates = current
              .moves({ verbose: true, square: orig as Square })
              .filter((m) => m.to === dest);
            const promoOptions = candidates
              .map((m) => m.promotion)
              .filter((p): p is PromotionPiece => Boolean(p));

            if (candidates.length > 1 && promoOptions.length > 1) {
              const ordered = (['q', 'r', 'b', 'n'] as const).filter((p) =>
                promoOptions.includes(p),
              );
              setPendingPromotion({
                orig,
                dest,
                color: current.turn(),
                options: ordered,
              });
              return;
            }

            const result = current.move({
              from: orig,
              to: dest,
              promotion: promoOptions[0],
            });
            if (result && onMoveRef.current) {
              const uci = `${result.from}${result.to}${result.promotion ?? ''}`;
              onMoveRef.current(uci, result.san);
            } else {
              setLocalResetNonce((n) => n + 1);
            }
          },
        },
      },
      drawable: {
        autoShapes,
      },
    };

    api.set(config);
  }, [fen, orientation, interactive, lastMove, arrows, highlights, resetNonce, localResetNonce]);

  return (
    <div className="relative aspect-square w-full max-w-[600px] overflow-hidden rounded-xl border border-zinc-800 shadow-2xl shadow-black/50">
      <div ref={containerRef} className="h-full w-full" />
      {pendingPromotion && (
        <div
          className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Choose promotion piece"
          onClick={cancelPromotion}
        >
          <div
            className="flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {pendingPromotion.options.map((piece) => {
              const labels: Record<PromotionPiece, { name: string; symbol: string }> = {
                q: { name: 'Queen', symbol: pendingPromotion.color === 'w' ? '♕' : '♛' },
                r: { name: 'Rook', symbol: pendingPromotion.color === 'w' ? '♖' : '♜' },
                b: { name: 'Bishop', symbol: pendingPromotion.color === 'w' ? '♗' : '♝' },
                n: { name: 'Knight', symbol: pendingPromotion.color === 'w' ? '♘' : '♞' },
              };
              return (
                <button
                  key={piece}
                  type="button"
                  aria-label={`Promote to ${labels[piece].name}`}
                  onClick={() => confirmPromotion(piece)}
                  className="flex h-14 w-14 flex-col items-center justify-center rounded-lg border border-zinc-700 bg-zinc-950 text-zinc-100 transition hover:border-emerald-500 hover:bg-emerald-500/15"
                >
                  <span className="text-2xl leading-none">{labels[piece].symbol}</span>
                  <span className="mt-1 text-[10px] font-medium uppercase text-zinc-400">
                    {labels[piece].name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
