import { TokenFitEngine } from '../core/engine.js';
import type { ChartNote, ExerciseModeId, LocaleId, PostureId, SessionSummary, ThemeId, TokenFitConfig, TokenFitPrefs, TokenFitStats } from '../core/types.js';
export type PanelView = 'ready' | 'active' | 'summary';
export interface ClientSnapshot {
    view: PanelView;
    locale: LocaleId;
    running: boolean;
    paused: boolean;
    agentBusy: boolean;
    autoOpenedByAgent: boolean;
    prefs: TokenFitPrefs;
    stats: TokenFitStats;
    elapsedSec: number;
    remainSec: number;
    progressPct: number;
    surpassPct: number;
    sessionReps: number;
    rank: string;
    activeNote: ChartNote | null;
    noteRemainSec: number;
    notes: ChartNote[];
    summary: SessionSummary | null;
    telemetryPoints: number[];
}
export declare class TokenFitClientStore {
    readonly engine: TokenFitEngine;
    private listeners;
    private snapshot;
    private rafId;
    private lastFrameTs;
    private lastTelemetryTick;
    private autoTriggerTimer;
    private readonly config;
    private onRequestOpenSidebar?;
    private onRequestCloseSidebar?;
    constructor(config: TokenFitConfig, hooks?: {
        initialLocale?: LocaleId;
        onRequestOpenSidebar?: () => void;
        onRequestCloseSidebar?: () => void;
    });
    subscribe: (listener: () => void) => (() => void);
    getSnapshot: () => ClientSnapshot;
    private emit;
    private updatePrefs;
    setLocale: (nextLocale: LocaleId) => void;
    setMode: (modeId: ExerciseModeId) => void;
    setPosture: (postureId: PostureId) => void;
    togglePosture: () => void;
    setTheme: (themeId: ThemeId) => void;
    cycleTheme: () => void;
    setDuration: (durationSec: number) => void;
    toggleStealth: () => void;
    toggleSound: () => void;
    toggleAutoCompanion: () => void;
    pinSession: () => void;
    setView: (view: PanelView) => void;
    start: (durationSec?: number, fromAgent?: boolean) => void;
    togglePause: () => void;
    finish: (opts?: {
        showSummary?: boolean;
        tokensUsed?: string | null;
    }) => void;
    bossHide: () => void;
    notifyAgentStatus: (busy: boolean, tokensUsed?: string | null) => void;
    dispose(): void;
    private clearAutoTrigger;
    private stopLoop;
    private ensureLoop;
}
