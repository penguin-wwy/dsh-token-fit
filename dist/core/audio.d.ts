import type { ExerciseModeId, NoteType } from './types.js';
/**
 * Plays a subtle Web Audio API sine cue tailored per exercise mode (zero audio asset files).
 */
export declare function playBeatCue(type: NoteType, enabled: boolean, modeId?: ExerciseModeId): void;
