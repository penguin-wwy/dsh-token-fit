import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { DEFAULT_CONFIG, normalizeConfig } from './core/config.js';
import { createEmptyStats, rolloverStatsIfNeeded } from './core/storage.js';
import type { DshBaseContext, TokenFitConfig, TokenFitStats } from './core/types.js';

export const name = 'dsh-token-fit';
export { DEFAULT_CONFIG, normalizeConfig };

export function getDefaultStatsFilePath(): string {
  const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh');
  return join(dshHome, 'plugins', 'dsh-token-fit', 'stats.json');
}

export class HostStatsStore {
  readonly filePath: string;

  constructor(filePath: string = getDefaultStatsFilePath()) {
    this.filePath = filePath;
  }

  read(): TokenFitStats {
    try {
      const raw = readFileSync(this.filePath, 'utf8');
      const parsed = JSON.parse(raw) as TokenFitStats;
      return rolloverStatsIfNeeded(parsed);
    } catch {
      return createEmptyStats();
    }
  }

  write(stats: TokenFitStats): void {
    mkdirSync(dirname(this.filePath), { recursive: true });
    writeFileSync(this.filePath, `${JSON.stringify(stats, null, 2)}\n`, 'utf8');
  }
}

/**
 * DeepSeek Harness (Cordis) host-side plugin entry.
 *
 * Keeps zero context pollution: does NOT register any LLM tools or inject prompts
 * into conversation messages. Provides configuration validation and clean lifecycle
 * registration while the Web Client bundle (`./client`) mounts the right-sidebar UI.
 */
export function apply(ctx: DshBaseContext, rawConfig?: Partial<TokenFitConfig>): void {
  const config = normalizeConfig(rawConfig ?? ctx.config);
  if (!config.enabled) return;

  const logger = ctx.logger?.(name);
  logger?.info(
    `Loaded dsh-token-fit (mode=${config.defaultMode}, posture=${config.defaultPosture}, autoCompanion=${config.autoCompanion})`,
  );

  ctx.effect?.(() => {
    return () => {
      logger?.debug?.('Disposed dsh-token-fit host plugin');
    };
  }, 'dsh-token-fit host lifecycle');
}

export * from './core/types.js';
export * from './core/i18n.js';
export * from './core/exercises.js';
export * from './core/engine.js';
export * from './core/storage.js';
