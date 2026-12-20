/**
 * Subtle, gentle Web Audio chimes for interactive moments.
 * Never plays before user interaction and respects mute state.
 */

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, startDelay: number, duration: number, volume: number) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + startDelay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.04);
}

export function playPaperOpenChime(muted: boolean) {
  if (muted) return;
  // Soft music-box triad
  playTone(523.25, 0, 0.55, 0.045); // C5
  playTone(659.25, 0.09, 0.6, 0.04); // E5
  playTone(783.99, 0.18, 0.85, 0.038); // G5
}

export function playSparkleChime(muted: boolean) {
  if (muted) return;
  playTone(659.25, 0, 0.4, 0.035);
  playTone(880.0, 0.07, 0.45, 0.035);
  playTone(1046.5, 0.15, 0.65, 0.03);
}

export function playSoftPop(muted: boolean) {
  if (muted) return;
  playTone(440, 0, 0.18, 0.03);
  playTone(587.33, 0.05, 0.25, 0.025);
}

export function playCandleBlowChime(muted: boolean) {
  if (muted) return;
  playTone(783.99, 0, 0.5, 0.032);
  playTone(987.77, 0.1, 0.55, 0.03);
  playTone(1174.66, 0.22, 0.9, 0.035);
}

