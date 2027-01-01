import { playBeatCue } from '../core/audio.js';
import { THEME_ORDER } from '../core/config.js';
import { TokenFitEngine } from '../core/engine.js';
import { getCurrentRank } from '../core/exercises.js';
import { detectBrowserLocale, t } from '../core/i18n.js';
import {
  loadBrowserPrefs,
  loadBrowserStats,
  recordDuration,
  recordRep,
  saveBrowserPrefs,
  saveBrowserStats,
} from '../core/storage.js';
import type {
  ChartNote,
  ExerciseModeId,
  LocaleId,
  PostureId,
  SessionSummary,
  ThemeId,
  TokenFitConfig,
  TokenFitPrefs,
  TokenFitStats,
} from '../core/types.js';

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

export class TokenFitClientStore {
  readonly engine = new TokenFitEngine();
  private listeners = new Set<() => void>();
  private snapshot: ClientSnapshot;
  private rafId: number | null = null;
  private lastFrameTs: number | null = null;
  private lastTelemetryTick = 0;
  private autoTriggerTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly config: TokenFitConfig;
  private onRequestOpenSidebar?: () => void;
  private onRequestCloseSidebar?: () => void;

  constructor(
    config: TokenFitConfig,
    hooks?: {
      initialLocale?: LocaleId;
      onRequestOpenSidebar?: () => void;
      onRequestCloseSidebar?: () => void;
    },
  ) {
    this.config = config;
    this.onRequestOpenSidebar = hooks?.onRequestOpenSidebar;
    this.onRequestCloseSidebar = hooks?.onRequestCloseSidebar;

    const initialLocale = hooks?.initialLocale ?? detectBrowserLocale();
    const prefs = loadBrowserPrefs(config);
    const stats = loadBrowserStats();
    this.engine.locale = initialLocale;
    this.snapshot = {
      view: 'ready',
      locale: initialLocale,
      running: false,
      paused: false,
      agentBusy: false,
      autoOpenedByAgent: false,
      prefs,
      stats,
      elapsedSec: 0,
      remainSec: prefs.durationSec,
      progressPct: 0,
      surpassPct: 0,
      sessionReps: 0,
      rank: prefs.stealth ? 'L0 INIT' : t(initialLocale, 'rankWarmup'),
      activeNote: null,
      noteRemainSec: 0,
      notes: [],
      summary: null,
      telemetryPoints: Array(18).fill(52),
    };
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): ClientSnapshot => this.snapshot;

  private emit(patch: Partial<ClientSnapshot>): void {
    this.snapshot = { ...this.snapshot, ...patch };
    for (const listener of this.listeners) {
      listener();
    }
  }

  private updatePrefs(patch: Partial<TokenFitPrefs>): void {
    const nextPrefs = { ...this.snapshot.prefs, ...patch };
    saveBrowserPrefs(nextPrefs);
    this.emit({ prefs: nextPrefs });
  }

  setLocale = (nextLocale: LocaleId): void => {
    if (nextLocale === this.snapshot.locale) return;
    this.engine.setLocale(nextLocale);
    const { prefs } = this.snapshot;
    const rank = getCurrentRank(prefs.modeId, this.snapshot.elapsedSec, prefs.stealth, nextLocale);
    this.emit({
      locale: nextLocale,
      rank,
      notes: this.engine.running ? [...this.engine.notes] : this.snapshot.notes,
    });
  };

  setMode = (modeId: ExerciseModeId): void => {
    this.updatePrefs({ modeId });
    if (this.engine.running) {
      this.start(this.snapshot.prefs.durationSec, this.snapshot.autoOpenedByAgent);
    }
  };

  setPosture = (postureId: PostureId): void => {
    if (postureId === this.snapshot.prefs.postureId) return;
    this.updatePrefs({ postureId });
    if (this.engine.running) {
      this.engine.setPosture(postureId);
      this.emit({ notes: [...this.engine.notes] });
    }
  };

  togglePosture = (): void => {
    this.setPosture(this.snapshot.prefs.postureId === 'seated' ? 'standing' : 'seated');
  };

  setTheme = (themeId: ThemeId): void => {
    if (themeId === this.snapshot.prefs.themeId) return;
    this.updatePrefs({ themeId });
  };

  cycleTheme = (): void => {
    const idx = THEME_ORDER.indexOf(this.snapshot.prefs.themeId);
    const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length] ?? 'auto';
    this.setTheme(next);
  };

  setDuration = (durationSec: number): void => {
    this.updatePrefs({ durationSec });
    if (!this.engine.running) {
      this.emit({ remainSec: durationSec });
    }
  };

  toggleStealth = (): void => {
    this.updatePrefs({ stealth: !this.snapshot.prefs.stealth });
  };

  toggleSound = (): void => {
    this.updatePrefs({ soundOn: !this.snapshot.prefs.soundOn });
  };

  toggleAutoCompanion = (): void => {
    this.updatePrefs({ autoCompanion: !this.snapshot.prefs.autoCompanion });
  };

  pinSession = (): void => {
    this.emit({ autoOpenedByAgent: false });
  };

  setView = (view: PanelView): void => {
    this.emit({ view });
  };

  start = (durationSec?: number, fromAgent = false): void => {
    const dur = durationSec ?? this.snapshot.prefs.durationSec;
    const { modeId, postureId, stealth } = this.snapshot.prefs;
    const locale = this.snapshot.locale;
    this.engine.start({ modeId, postureId, durationSec: dur, locale });
    this.lastFrameTs = null;

    this.emit({
      view: 'active',
      running: true,
      paused: false,
      autoOpenedByAgent: fromAgent,
      elapsedSec: 0,
      remainSec: dur,
      progressPct: 0,
      surpassPct: 0,
      sessionReps: 0,
      rank: stealth ? 'L0 INIT' : t(locale, 'rankWarmup'),
      activeNote: null,
      noteRemainSec: 0,
      notes: [...this.engine.notes],
      summary: null,
    });

    this.ensureLoop();
  };

  togglePause = (): void => {
    if (!this.engine.running) return;
    const paused = this.engine.togglePause();
    this.emit({ paused });
  };

  finish = (opts?: { showSummary?: boolean; tokensUsed?: string | null }): void => {
    const showSummary = opts?.showSummary ?? true;
    const tokensUsed = opts?.tokensUsed ?? null;
    this.stopLoop();

    const summary = this.engine.stop(this.snapshot.prefs.stealth, tokensUsed);
    let nextStats = this.snapshot.stats;
    if (summary && summary.elapsedSec >= 2) {
      nextStats = recordDuration(nextStats, summary.elapsedSec);
      saveBrowserStats(nextStats);
    }

    this.emit({
      running: false,
      paused: false,
      autoOpenedByAgent: false,
      activeNote: null,
      noteRemainSec: 0,
      stats: nextStats,
      summary: showSummary && summary && summary.elapsedSec >= 2 ? summary : null,
      view: showSummary && summary && summary.elapsedSec >= 2 ? 'summary' : 'ready',
    });
  };

  bossHide = (): void => {
    this.clearAutoTrigger();
    this.finish({ showSummary: false });
    this.onRequestCloseSidebar?.();
  };

  notifyAgentStatus = (busy: boolean, tokensUsed?: string | null): void => {
    this.emit({ agentBusy: busy });
    this.clearAutoTrigger();

    if (busy) {
      if (this.snapshot.prefs.autoCompanion && !this.engine.running) {
        const delayMs = Math.max(1000, this.config.autoTriggerDelaySec * 1000);
        this.autoTriggerTimer = setTimeout(() => {
          if (this.snapshot.agentBusy && !this.engine.running) {
            this.onRequestOpenSidebar?.();
            this.start(this.snapshot.prefs.durationSec, true);
          }
        }, delayMs);
      }
    } else if (this.engine.running && this.snapshot.autoOpenedByAgent) {
      this.finish({ showSummary: true, tokensUsed: tokensUsed ?? null });
    }
  };

  dispose(): void {
    this.clearAutoTrigger();
    this.stopLoop();
    this.listeners.clear();
  }

  private clearAutoTrigger(): void {
    if (this.autoTriggerTimer) {
      clearTimeout(this.autoTriggerTimer);
      this.autoTriggerTimer = null;
    }
  }

  private stopLoop(): void {
    if (this.rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.rafId);
    }
    this.rafId = null;
    this.lastFrameTs = null;
  }

  private ensureLoop(): void {
    if (this.rafId !== null || typeof requestAnimationFrame !== 'function') return;
    const step = (ts: number) => {
      if (!this.engine.running) {
        this.rafId = null;
        return;
      }
      if (this.lastFrameTs === null) this.lastFrameTs = ts;
      const dt = (ts - this.lastFrameTs) / 1000;
      this.lastFrameTs = ts;

      const { prefs } = this.snapshot;
      const res = this.engine.tick(dt, prefs.stealth);

      let nextStats = this.snapshot.stats;
      if (res.newlyHitNote) {
        nextStats = recordRep(nextStats, prefs.modeId, prefs.postureId);
        saveBrowserStats(nextStats);
        playBeatCue(res.newlyHitNote.type, prefs.soundOn, prefs.modeId);
      }

      let nextTelemetry = this.snapshot.telemetryPoints;
      if (prefs.stealth && ts - this.lastTelemetryTick > 130) {
        this.lastTelemetryTick = ts;
        const targetY = res.activeNote ? (res.activeNote.type === 'short' ? 12 : 18) : 50;
        const jitter = (Math.random() - 0.5) * 8;
        const clamped = Math.max(8, Math.min(58, targetY + jitter));
        nextTelemetry = [...nextTelemetry.slice(1), clamped];
      }

      if (res.completed) {
        this.emit({ stats: nextStats, telemetryPoints: nextTelemetry });
        this.finish({ showSummary: true });
        return;
      }

      this.emit({
        elapsedSec: res.elapsedSec,
        remainSec: res.remainSec,
        progressPct: res.progressPct,
        surpassPct: res.surpassPct,
        sessionReps: res.sessionReps,
        rank: res.rank,
        activeNote: res.activeNote,
        noteRemainSec: res.noteRemainSec,
        stats: nextStats,
        telemetryPoints: nextTelemetry,
      });

      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }
}
