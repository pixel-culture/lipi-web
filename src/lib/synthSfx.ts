// Tiny zero-dependency Web Audio synthesizer for tactile console keycap clicks.
// Strictly muted by default; only runs after the user enables SFX.

type SfxKind = 'press' | 'tick' | 'mode' | 'snap';

let audioCtx: AudioContext | null = null;
let sfxEnabled = false;

export function setSfxEnabled(next: boolean): void {
  sfxEnabled = next;
  if (next && !audioCtx && typeof window !== 'undefined') {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (next && audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

export function isSfxEnabled(): boolean {
  return sfxEnabled;
}

export function playKeyClick(kind: SfxKind = 'press'): void {
  if (!sfxEnabled || typeof window === 'undefined') return;
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  const configs: Record<SfxKind, { type: OscillatorType; f0: number; f1: number; dur: number; vol: number }> = {
    press: { type: 'triangle', f0: 360, f1: 110, dur: 0.045, vol: 0.085 },
    tick: { type: 'sine', f0: 680, f1: 280, dur: 0.028, vol: 0.05 },
    mode: { type: 'square', f0: 420, f1: 620, dur: 0.055, vol: 0.035 },
    snap: { type: 'triangle', f0: 520, f1: 190, dur: 0.05, vol: 0.07 },
  };

  const c = configs[kind];
  osc.type = c.type;
  osc.frequency.setValueAtTime(c.f0, now);
  osc.frequency.exponentialRampToValueAtTime(c.f1, now + c.dur);

  gain.gain.setValueAtTime(c.vol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + c.dur);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + c.dur + 0.01);
}
