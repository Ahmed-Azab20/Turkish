const SOUND_STORAGE_KEY = 'turkish_a1_sound_enabled_v1';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  try {
    const raw = localStorage.getItem(SOUND_STORAGE_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // Ignore
  }
}

function playTone(
  freq: number,
  startOffsetSec: number,
  durationSec: number,
  volume: number,
  type: OscillatorType = 'sine'
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playCorrectChime(): void {
  if (!isSoundEnabled()) return;
  try {
    playTone(523.25, 0, 0.13, 0.08, 'sine'); // C5
    playTone(659.25, 0.08, 0.18, 0.09, 'sine'); // E5
  } catch {
    // Ignore
  }
}

export function playWrongTone(): void {
  if (!isSoundEnabled()) return;
  try {
    playTone(246.94, 0, 0.14, 0.07, 'triangle'); // B3
    playTone(207.65, 0.1, 0.18, 0.07, 'triangle'); // G#3
  } catch {
    // Ignore
  }
}

export function playCelebrationChord(): void {
  if (!isSoundEnabled()) return;
  try {
    playTone(523.25, 0, 0.18, 0.07, 'sine'); // C5
    playTone(659.25, 0.08, 0.2, 0.07, 'sine'); // E5
    playTone(783.99, 0.16, 0.24, 0.08, 'sine'); // G5
    playTone(1046.5, 0.24, 0.32, 0.08, 'sine'); // C6
  } catch {
    // Ignore
  }
}
