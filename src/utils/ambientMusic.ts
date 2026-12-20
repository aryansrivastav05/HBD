/**
 * Crystal-Clear, Peaceful "Happy Birthday" Music-Box Engine (Web Audio API)
 *
 * Clean pure tones with zero noisy/detuned background pads, gentle single-note
 * soft bass accompaniment on downbeats, and clear, comfortable volume.
 */

interface MelodyStep {
  /** Melody note frequency in Hz (0 = gentle rest) */
  freq: number;
  /** Duration in milliseconds */
  dur: number;
  /** Optional clean single bass note for warmth (no muddy chord hum) */
  bass?: number;
  /** Softness multiplier (0–1) */
  vel?: number;
}

// Clear, sweet music-box register (C5 octave range — crisp without being shrill)
const G4 = 392.0;
const A4 = 440.0;
const B4 = 493.88;
const C5 = 523.25;
const D5 = 587.33;
const E5 = 659.25;
const F5 = 698.46;
const G5 = 783.99;

// Clean single bass notes (C major / F major harmony, no detuned pads)
const BASS_C = 130.81;
const BASS_G = 196.0;
const BASS_F = 174.61;

const BEAT = 600;

// "Happy Birthday to You" in clean, bright C major
const HAPPY_BIRTHDAY_MELODY: MelodyStep[] = [
  // "Happy birthday to you"
  { freq: G4, dur: BEAT * 0.65, vel: 0.78 },
  { freq: G4, dur: BEAT * 0.35, vel: 0.72 },
  { freq: A4, dur: BEAT * 1.0, bass: BASS_C, vel: 0.9 },
  { freq: G4, dur: BEAT * 1.0, vel: 0.86 },
  { freq: C5, dur: BEAT * 1.0, vel: 0.96 },
  { freq: B4, dur: BEAT * 2.0, bass: BASS_G, vel: 0.88 },

  // "Happy birthday to you"
  { freq: G4, dur: BEAT * 0.65, vel: 0.78 },
  { freq: G4, dur: BEAT * 0.35, vel: 0.72 },
  { freq: A4, dur: BEAT * 1.0, bass: BASS_G, vel: 0.9 },
  { freq: G4, dur: BEAT * 1.0, vel: 0.86 },
  { freq: D5, dur: BEAT * 1.0, vel: 0.98 },
  { freq: C5, dur: BEAT * 2.0, bass: BASS_C, vel: 0.92 },

  // "Happy birthday dear Kanishka"
  { freq: G4, dur: BEAT * 0.65, vel: 0.78 },
  { freq: G4, dur: BEAT * 0.35, vel: 0.72 },
  { freq: G5, dur: BEAT * 1.0, bass: BASS_C, vel: 0.96 },
  { freq: E5, dur: BEAT * 1.0, vel: 0.92 },
  { freq: C5, dur: BEAT * 1.0, bass: BASS_F, vel: 0.9 },
  { freq: B4, dur: BEAT * 1.0, vel: 0.84 },
  { freq: A4, dur: BEAT * 1.8, bass: BASS_F, vel: 0.86 },

  // "Happy birthday to you"
  { freq: F5, dur: BEAT * 0.65, vel: 0.88 },
  { freq: F5, dur: BEAT * 0.35, vel: 0.78 },
  { freq: E5, dur: BEAT * 1.0, bass: BASS_C, vel: 0.94 },
  { freq: C5, dur: BEAT * 1.0, vel: 0.88 },
  { freq: D5, dur: BEAT * 1.0, bass: BASS_G, vel: 0.92 },
  { freq: C5, dur: BEAT * 2.6, bass: BASS_C, vel: 0.95 },

  // Peaceful short pause before repeating
  { freq: 0, dur: 1800 },
];

class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private playing = false;
  private volume = 0.72;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(
        this.muted ? 0 : this.volume * 0.78,
        this.ctx.currentTime
      );
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playCleanBass(freq: number) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Gentle soft pluck, quick clean fade (no lingering muddy hum)
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 1.2);
  }

  private playClearNote(freq: number, velocity: number, durationSec: number) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const decay = Math.max(0.95, Math.min(2.1, durationSec * 1.4));

    // Pure, crystal-clear music-box tone
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const peak = 0.24 * velocity;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + decay + 0.04);
  }

  private tick = () => {
    if (!this.playing) return;

    const step = HAPPY_BIRTHDAY_MELODY[this.stepIndex];
    if (step.bass) {
      this.playCleanBass(step.bass);
    }
    if (step.freq > 0) {
      this.playClearNote(step.freq, step.vel ?? 0.85, step.dur / 1000);
    }

    this.stepIndex = (this.stepIndex + 1) % HAPPY_BIRTHDAY_MELODY.length;
    this.timerId = window.setTimeout(this.tick, step.dur);
  };

  public start() {
    if (this.playing) return;
    this.ensureContext();
    this.playing = true;
    this.tick();
  }

  public pause() {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public setVolume(next: number) {
    this.volume = Math.max(0, Math.min(1, next));
    this.syncGain();
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    this.syncGain();
  }

  private syncGain() {
    if (!this.ctx || !this.masterGain) return;
    const target = this.muted ? 0 : this.volume * 0.78;
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.06);
  }
}

export const ambientMusic = new AmbientMusicEngine();
