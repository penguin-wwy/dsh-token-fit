import {
  buildExerciseChart,
  getCurrentRank,
  relabelUpcomingNotes,
} from './exercises.js';
import type {
  ChartNote,
  ExerciseModeId,
  LocaleId,
  PostureId,
  SessionSummary,
} from './types.js';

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
export class TokenFitEngine {
  running = false;
  paused = false;
  modeId: ExerciseModeId = 'kegel';
  postureId: PostureId = 'seated';
  locale: LocaleId = 'zh';
  durationSec = 120;
  elapsedSec = 0;
  sessionReps = 0;
  notes: ChartNote[] = [];

  start(options: EngineStartOptions): void {
    this.modeId = options.modeId;
    this.postureId = options.postureId;
    this.locale = options.locale ?? this.locale;
    this.durationSec = Math.max(15, options.durationSec);
    this.elapsedSec = 0;
    this.sessionReps = 0;
    this.paused = false;
    this.running = true;
    this.notes = buildExerciseChart(this.modeId, this.postureId, this.durationSec, this.locale);
  }

  togglePause(): boolean {
    if (!this.running) return false;
    this.paused = !this.paused;
    return this.paused;
  }

  setPosture(nextPosture: PostureId): void {
    if (nextPosture === this.postureId) return;
    this.postureId = nextPosture;
    if (this.running) {
      relabelUpcomingNotes(this.notes, this.elapsedSec, this.modeId, this.postureId, this.locale);
    }
  }

  setLocale(nextLocale: LocaleId): void {
    if (nextLocale === this.locale) return;
    this.locale = nextLocale;
    if (this.running) {
      relabelUpcomingNotes(this.notes, this.elapsedSec, this.modeId, this.postureId, this.locale);
    }
  }

  switchMode(nextMode: ExerciseModeId): void {
    this.modeId = nextMode;
    if (this.running) {
      this.start({
        modeId: this.modeId,
        postureId: this.postureId,
        durationSec: this.durationSec,
        locale: this.locale,
      });
    }
  }

  tick(dtSec: number, stealth = false): EngineTickResult {
    const safeDt = Math.max(0, Math.min(0.25, dtSec));
    let completed = false;

    if (this.running && !this.paused) {
      this.elapsedSec += safeDt;
      if (this.elapsedSec >= this.durationSec) {
        this.elapsedSec = this.durationSec;
        completed = true;
      }
    }

    let activeNote: ChartNote | null = null;
    let newlyHitNote: ChartNote | null = null;

    if (this.running) {
      for (const note of this.notes) {
        if (this.elapsedSec >= note.start && this.elapsedSec <= note.start + note.dur) {
          activeNote = note;
          if (!note.counted) {
            note.counted = true;
            this.sessionReps += 1;
            newlyHitNote = note;
          }
          break;
        }
      }
    }

    const remainSec = Math.max(0, this.durationSec - this.elapsedSec);
    const noteRemainSec = activeNote
      ? Math.max(0, activeNote.start + activeNote.dur - this.elapsedSec)
      : 0;
    const progressPct = Math.min(100, (this.elapsedSec / this.durationSec) * 100);
    const surpassPct = Math.min(99, Math.floor((this.elapsedSec / this.durationSec) * 99));
    const rank = getCurrentRank(this.modeId, this.elapsedSec, stealth, this.locale);

    return {
      completed,
      activeNote,
      newlyHitNote,
      noteRemainSec,
      elapsedSec: this.elapsedSec,
      remainSec,
      progressPct,
      surpassPct,
      sessionReps: this.sessionReps,
      rank,
    };
  }

  stop(stealth = false, tokensUsed: string | null = null): SessionSummary | null {
    if (!this.running) return null;
    const summary: SessionSummary = {
      modeId: this.modeId,
      postureId: this.postureId,
      elapsedSec: this.elapsedSec,
      reps: this.sessionReps,
      rank: getCurrentRank(this.modeId, this.elapsedSec, stealth, this.locale),
      tokensUsed,
    };
    this.running = false;
    this.paused = false;
    return summary;
  }
}
