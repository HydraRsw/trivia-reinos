const KEY = 'trivia-reinos:silencio';
let muted = false;
try { muted = localStorage.getItem(KEY) === '1'; } catch { /* sin almacenamiento, con sonido */ }
let ctx: AudioContext | undefined;

const TUNES = {
  right: [[660, 0], [880, 0.1]],
  wrong: [[220, 0], [165, 0.14]],
  spin: [[330, 0], [392, 0.06], [494, 0.12]],
  win: [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36]],
} as const;

export function play(tune: keyof typeof TUNES) {
  if (muted) return;
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    for (const [freq, at] of TUNES[tune]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + at;
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.22);
    }
  } catch { /* el sonido nunca debe romper la partida */ }
}

export const isMuted = () => muted;
export function setMuted(value: boolean) {
  muted = value;
  try { localStorage.setItem(KEY, value ? '1' : '0'); } catch { /* idem */ }
}
