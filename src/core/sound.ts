export type SoundKind = 'move' | 'capture' | 'correct' | 'wrong';

let ctx: AudioContext | null = null;
const MUTE_KEY = 'chess-lab-muted';

export function isSoundMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setSoundMuted(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore storage errors
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }
  return ctx;
}

function tone(
  ac: AudioContext,
  freq: number,
  durationSec: number,
  type: OscillatorType,
  gainPeak: number,
  delaySec = 0,
): void {
  const now = ac.currentTime + delaySec;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playSound(kind: SoundKind): void {
  if (isSoundMuted()) return;
  const ac = getAudioContext();
  if (!ac) return;

  switch (kind) {
    case 'move':
      tone(ac, 220, 0.06, 'triangle', 0.08);
      break;
    case 'capture':
      tone(ac, 160, 0.09, 'sawtooth', 0.09);
      break;
    case 'correct':
      tone(ac, 523.25, 0.1, 'sine', 0.09, 0);
      tone(ac, 659.25, 0.14, 'sine', 0.09, 0.07);
      break;
    case 'wrong':
      tone(ac, 190, 0.14, 'sawtooth', 0.08, 0);
      tone(ac, 145, 0.18, 'sawtooth', 0.08, 0.09);
      break;
  }
}
