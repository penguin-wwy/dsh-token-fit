import type { ExerciseModeId, NoteType } from './types.js';

let sharedAudioCtx: AudioContext | null = null;

const MODE_PITCH: Record<ExerciseModeId, { short: number; long: number; decayS: number; decayL: number; gain: number }> = {
  kegel:   { short: 680, long: 440, decayS: 0.08, decayL: 0.16, gain: 0.045 },
  calf:    { short: 520, long: 360, decayS: 0.09, decayL: 0.18, gain: 0.045 },
  stretch: { short: 392, long: 330, decayS: 0.14, decayL: 0.28, gain: 0.036 },
  neck:    { short: 432, long: 294, decayS: 0.16, decayL: 0.30, gain: 0.035 },
};

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Plays a subtle Web Audio API sine cue tailored per exercise mode (zero audio asset files).
 */
export function playBeatCue(
  type: NoteType,
  enabled: boolean,
  modeId: ExerciseModeId = 'kegel',
): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const profile = MODE_PITCH[modeId] ?? MODE_PITCH.kegel;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = type === 'short' ? profile.short : profile.long;

    const now = ctx.currentTime;
    const decay = type === 'short' ? profile.decayS : profile.decayL;
    gain.gain.setValueAtTime(profile.gain, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + decay + 0.02);
  } catch {
    // Ignore autoplay/device audio failures gracefully.
  }
}
