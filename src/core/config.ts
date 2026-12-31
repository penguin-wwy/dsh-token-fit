import { isExerciseModeId, isPostureId } from './exercises.js';
import type { ThemeId, TokenFitConfig } from './types.js';

export const THEME_ORDER: ThemeId[] = ['auto', 'aurora', 'daylight', 'midnight'];

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && (THEME_ORDER as string[]).includes(value);
}

export const DEFAULT_CONFIG: TokenFitConfig = {
  enabled: true,
  autoCompanion: true,
  autoTriggerDelaySec: 5,
  defaultMode: 'kegel',
  defaultPosture: 'seated',
  defaultTheme: 'auto',
  defaultDurationSec: 120,
  stealthModeDefault: false,
  soundEnabled: false,
};

export function normalizeConfig(raw?: Partial<TokenFitConfig>): TokenFitConfig {
  const src = raw ?? {};
  return {
    enabled: typeof src.enabled === 'boolean' ? src.enabled : DEFAULT_CONFIG.enabled,
    autoCompanion:
      typeof src.autoCompanion === 'boolean' ? src.autoCompanion : DEFAULT_CONFIG.autoCompanion,
    autoTriggerDelaySec:
      typeof src.autoTriggerDelaySec === 'number' && src.autoTriggerDelaySec >= 1
        ? src.autoTriggerDelaySec
        : DEFAULT_CONFIG.autoTriggerDelaySec,
    defaultMode: isExerciseModeId(src.defaultMode) ? src.defaultMode : DEFAULT_CONFIG.defaultMode,
    defaultPosture: isPostureId(src.defaultPosture)
      ? src.defaultPosture
      : DEFAULT_CONFIG.defaultPosture,
    defaultTheme: isThemeId(src.defaultTheme) ? src.defaultTheme : DEFAULT_CONFIG.defaultTheme,
    defaultDurationSec:
      typeof src.defaultDurationSec === 'number' && src.defaultDurationSec >= 30
        ? src.defaultDurationSec
        : DEFAULT_CONFIG.defaultDurationSec,
    stealthModeDefault:
      typeof src.stealthModeDefault === 'boolean'
        ? src.stealthModeDefault
        : DEFAULT_CONFIG.stealthModeDefault,
    soundEnabled:
      typeof src.soundEnabled === 'boolean' ? src.soundEnabled : DEFAULT_CONFIG.soundEnabled,
  };
}
