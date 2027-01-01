const SYSTEM_SOUND_SRC = '/assets/aistudio/solo_leveling_system_b7dd3a9a.mp3';

let sharedAudio: HTMLAudioElement | null = null;
let lastPlayedAt = 0;
let unlocked = false;

function getAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudio) {
    sharedAudio = new Audio(SYSTEM_SOUND_SRC);
    sharedAudio.preload = 'auto';
    sharedAudio.volume = 0.72;
  }
  return sharedAudio;
}

export function unlockSystemAudio() {
  if (unlocked || typeof window === 'undefined') return;
  const audio = getAudio();
  if (!audio) return;
  unlocked = true;
  // Prime buffer gently on first user gesture without forcing audible output if muted later
  try {
    audio.load();
  } catch {
    // ignore preload errors
  }
}

export function playTransitionSound(enabled: boolean, options?: { force?: boolean; volume?: number }) {
  if (!enabled || typeof window === 'undefined') return;
  const now = Date.now();
  // Cooldown guard so rapid clicks never stack distorted audio
  if (!options?.force && now - lastPlayedAt < 180) return;
  lastPlayedAt = now;

  try {
    const audio = getAudio();
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    audio.volume = options?.volume ?? 0.68;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay blocked before first gesture; will play on next interaction
      });
    }
  } catch {
    // Ignore audio errors on constrained devices
  }
}

/**
 * Optional crisp chime when the gym rest timer reaches zero.
 */
export function playRestCompleteChime(enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = [587.33, 880, 1174.66];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.11);
      gain.gain.setValueAtTime(0.001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.11 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.4);
    });
  } catch {
    // Fallback to system sound if Web Audio unavailable
    playTransitionSound(true, { force: true, volume: 0.45 });
  }
}
