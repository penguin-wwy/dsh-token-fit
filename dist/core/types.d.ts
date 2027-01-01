export type ExerciseModeId = 'kegel' | 'calf' | 'stretch' | 'neck';
export type PostureId = 'seated' | 'standing';
export type ThemeId = 'auto' | 'aurora' | 'daylight' | 'midnight';
export type LocaleId = 'zh' | 'en';
export type NoteType = 'short' | 'long';
export interface ChartNote {
    start: number;
    dur: number;
    type: NoteType;
    label: string;
    stealthLabel: string;
    customCue?: string;
    counted: boolean;
}
export interface CueCopy {
    title: string;
    sub: string;
    stealthTitle: string;
    stealthSub: string;
}
export interface LegendCopy {
    short: string;
    long: string;
    rest: string;
}
export interface PostureVariant {
    name: string;
    stealthStars: string;
    tag: string;
    desc: string;
    legend: LegendCopy;
    cues: {
        short: CueCopy;
        long: CueCopy;
        rest: CueCopy;
    };
    noteShort: string;
    noteLong?: string;
    noteLongLeft?: string;
    noteLongRight?: string;
}
export interface RankTier {
    sec: number;
    pct: number;
    short: string;
    name: string;
}
export interface PostureDef {
    id: PostureId;
    icon: string;
    label: string;
    fullLabel: string;
    stealthLabel: string;
}
export interface ExerciseModeDef {
    id: ExerciseModeId;
    shortName: string;
    icon: string;
    cmd: string;
    bpm: number;
    bpmByPosture?: Partial<Record<PostureId, number>>;
    /** Visual track scroll speed multiplier (1.0 = standard, <0.6 = calm stretching/breathing). */
    scrollSpeed: number;
    unitLabel: string;
    stealthTitle: string;
    stealthIcon: string;
    stealthSub: string;
    stealthLegend: LegendCopy;
    postureVariant: Record<PostureId, PostureVariant>;
    ranks: RankTier[];
    buildChart: (durationSec: number, variant: PostureVariant, postureId: PostureId) => ChartNote[];
}
export interface TokenFitConfig {
    enabled: boolean;
    autoCompanion: boolean;
    autoTriggerDelaySec: number;
    defaultMode: ExerciseModeId;
    defaultPosture: PostureId;
    defaultTheme: ThemeId;
    defaultDurationSec: number;
    stealthModeDefault: boolean;
    soundEnabled: boolean;
}
export interface TokenFitStats {
    date: string;
    totalReps: number;
    totalSec: number;
    streakDays: number;
    byMode: Record<ExerciseModeId, number>;
    byPosture: Record<PostureId, number>;
}
export interface TokenFitPrefs {
    modeId: ExerciseModeId;
    postureId: PostureId;
    themeId: ThemeId;
    durationSec: number;
    autoCompanion: boolean;
    stealth: boolean;
    soundOn: boolean;
}
export interface SessionSummary {
    modeId: ExerciseModeId;
    postureId: PostureId;
    elapsedSec: number;
    reps: number;
    rank: string;
    tokensUsed?: string | null;
}
export interface ParsedCommand {
    kind: 'start' | 'posture' | 'stealth' | 'help';
    modeId?: ExerciseModeId;
    postureId?: PostureId;
    durationSec?: number;
}
/**
 * Structural Cordis / DeepSeek Harness context interfaces.
 * Kept self-contained so the plugin compiles cleanly without coupling to host internals.
 */
export type Disposer = () => void;
export interface SidebarRightTabGuideEntry {
    id: string;
    order?: number;
    title: () => string;
    description?: () => string;
    icon?: () => unknown;
}
export interface SidebarRightTabDefinition {
    id: string;
    kind: string;
    priority?: 'extension' | 'builtin' | 'fallback';
    patterns?: string[];
    title: (address?: string) => string;
    guide?: SidebarRightTabGuideEntry[];
}
export interface SidebarRightTabsService {
    register: (def: SidebarRightTabDefinition) => Disposer | void;
}
export interface SidebarRightService {
    openTab?: (kind: string, options?: Record<string, unknown>) => unknown;
    isExpanded?: () => boolean;
    toggleExpanded?: () => void;
    setExpanded?: (expanded: boolean) => void;
}
export interface SlotsService {
    inject?: (slotName: string, callback: () => Disposer | void) => Disposer | void;
    register: (target: string | {
        name: string;
        key?: string;
        id?: string;
        order?: number;
    }, component: unknown) => Disposer | void;
}
export interface DshBaseContext {
    effect?: (callback: () => Disposer | void, label?: string) => Disposer | void;
    inject?: (deps: string[], callback: (ctx: DshClientContext) => Disposer | void) => Disposer | void;
    get?: <T = unknown>(serviceName: string) => T | undefined;
    on?: (event: string, listener: (...args: unknown[]) => void) => Disposer | void;
    logger?: (name: string) => {
        info: (...args: unknown[]) => void;
        warn: (...args: unknown[]) => void;
        debug?: (...args: unknown[]) => void;
    };
    config?: Partial<TokenFitConfig>;
}
export interface LocaleService {
    register: (namespace: string, dicts: Record<string, Record<string, string>>) => Disposer | void;
    bind: (namespace: string) => (key: string) => string | undefined;
    current?: string;
    locale?: string;
    getLocale?: () => string;
    getSnapshot?: () => {
        active?: string;
        locale?: string;
    } | undefined;
    subscribe?: (listener: (locale?: string) => void) => Disposer | void;
    onChange?: (listener: (locale?: string) => void) => Disposer | void;
}
export interface DshClientContext extends DshBaseContext {
    sidebarRightTabs?: SidebarRightTabsService;
    sidebarRight?: SidebarRightService;
    slots?: SlotsService;
    locale?: LocaleService;
}
