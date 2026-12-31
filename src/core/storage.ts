import { isThemeId } from './config.js';
import { isExerciseModeId, isPostureId } from './exercises.js';
import type {
  ExerciseModeId,
  PostureId,
  TokenFitConfig,
  TokenFitPrefs,
  TokenFitStats,
} from './types.js';

const STATS_KEY = 'dsh_token_fit_stats_v1';
const PREFS_KEY = 'dsh_token_fit_prefs_v1';

export function getTodayKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(now: Date = new Date()): string {
  const prev = new Date(now.getTime() - 86_400_000);
  return getTodayKey(prev);
}

export function createEmptyStats(dateKey: string = getTodayKey(), streakDays = 1): TokenFitStats {
  return {
    date: dateKey,
    totalReps: 0,
    totalSec: 0,
    streakDays,
    byMode: { kegel: 0, calf: 0, stretch: 0, neck: 0 },
    byPosture: { seated: 0, standing: 0 },
  };
}

export function rolloverStatsIfNeeded(stats: TokenFitStats, now: Date = new Date()): TokenFitStats {
  const today = getTodayKey(now);
  if (stats.date === today) return stats;
  const consecutive = stats.date === getYesterdayKey(now) && stats.totalReps > 0;
  return createEmptyStats(today, consecutive ? stats.streakDays + 1 : 1);
}

export function loadBrowserStats(now: Date = new Date()): TokenFitStats {
  try {
    if (typeof localStorage === 'undefined') return createEmptyStats(getTodayKey(now));
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return createEmptyStats(getTodayKey(now));
    const parsed = JSON.parse(raw) as Partial<TokenFitStats>;
    if (!parsed || typeof parsed !== 'object') return createEmptyStats(getTodayKey(now));
    const normalized: TokenFitStats = {
      date: typeof parsed.date === 'string' ? parsed.date : getTodayKey(now),
      totalReps: Number(parsed.totalReps) || 0,
      totalSec: Number(parsed.totalSec) || 0,
      streakDays: Math.max(1, Number(parsed.streakDays) || 1),
      byMode: {
        kegel: Number(parsed.byMode?.kegel) || 0,
        calf: Number(parsed.byMode?.calf) || 0,
        stretch: Number(parsed.byMode?.stretch) || 0,
        neck: Number(parsed.byMode?.neck) || 0,
      },
      byPosture: {
        seated: Number(parsed.byPosture?.seated) || 0,
        standing: Number(parsed.byPosture?.standing) || 0,
      },
    };
    return rolloverStatsIfNeeded(normalized, now);
  } catch {
    return createEmptyStats(getTodayKey(now));
  }
}

export function saveBrowserStats(stats: TokenFitStats): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota or private-mode errors.
  }
}

export function recordRep(
  stats: TokenFitStats,
  modeId: ExerciseModeId,
  postureId: PostureId,
  now: Date = new Date(),
): TokenFitStats {
  const fresh = rolloverStatsIfNeeded(stats, now);
  return {
    ...fresh,
    totalReps: fresh.totalReps + 1,
    byMode: {
      ...fresh.byMode,
      [modeId]: (fresh.byMode[modeId] || 0) + 1,
    },
    byPosture: {
      ...fresh.byPosture,
      [postureId]: (fresh.byPosture[postureId] || 0) + 1,
    },
  };
}

export function recordDuration(
  stats: TokenFitStats,
  elapsedSec: number,
  now: Date = new Date(),
): TokenFitStats {
  if (elapsedSec < 2) return stats;
  const fresh = rolloverStatsIfNeeded(stats, now);
  return {
    ...fresh,
    totalSec: Math.round(fresh.totalSec + elapsedSec),
  };
}

export function loadBrowserPrefs(defaults: TokenFitConfig): TokenFitPrefs {
  const fallback: TokenFitPrefs = {
    modeId: defaults.defaultMode,
    postureId: defaults.defaultPosture,
    themeId: defaults.defaultTheme,
    durationSec: defaults.defaultDurationSec,
    autoCompanion: defaults.autoCompanion,
    stealth: defaults.stealthModeDefault,
    soundOn: defaults.soundEnabled,
  };
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<TokenFitPrefs>;
    return {
      modeId: isExerciseModeId(parsed.modeId) ? parsed.modeId : fallback.modeId,
      postureId: isPostureId(parsed.postureId) ? parsed.postureId : fallback.postureId,
      themeId: isThemeId(parsed.themeId) ? parsed.themeId : fallback.themeId,
      durationSec:
        typeof parsed.durationSec === 'number' && parsed.durationSec >= 30
          ? parsed.durationSec
          : fallback.durationSec,
      autoCompanion:
        typeof parsed.autoCompanion === 'boolean' ? parsed.autoCompanion : fallback.autoCompanion,
      stealth: typeof parsed.stealth === 'boolean' ? parsed.stealth : fallback.stealth,
      soundOn: typeof parsed.soundOn === 'boolean' ? parsed.soundOn : fallback.soundOn,
    };
  } catch {
    return fallback;
  }
}

export function saveBrowserPrefs(prefs: TokenFitPrefs): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors.
  }
}
