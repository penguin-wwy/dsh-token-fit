import type { ChartNote, ExerciseModeId, LocaleId, PostureId, SessionSummary } from './types.js';
export interface EngineTickResult {
    completed: boolean;
    activeNote: ChartNote | null;
    newlyHitNote: ChartNote | null;
    noteRemainSec: number;
    elapsedSec: number;
    remainSec: number;
    progressPct: number;
    surpassPct: number;
    sessionReps: number;
    rank: string;
}
export interface EngineStartOptions {
    modeId: ExerciseModeId;
    postureId: PostureId;
    durationSec: number;
    locale?: LocaleId;
}
/**
 * Pure, framework-agnostic rhythm training engine.
 * Can be driven by requestAnimationFrame in the browser or deterministically stepped in tests.
 */
export declare class TokenFitEngine {
    running: boolean;
    paused: boolean;
    modeId: ExerciseModeId;
    postureId: PostureId;
    locale: LocaleId;
    durationSec: number;
    elapsedSec: number;
    sessionReps: number;
    notes: ChartNote[];
    start(options: EngineStartOptions): void;
    togglePause(): boolean;
    setPosture(nextPosture: PostureId): void;
    setLocale(nextLocale: LocaleId): void;
    switchMode(nextMode: ExerciseModeId): void;
    tick(dtSec: number, stealth?: boolean): EngineTickResult;
    stop(stealth?: boolean, tokensUsed?: string | null): SessionSummary | null;
}
