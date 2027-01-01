import { DEFAULT_CONFIG, normalizeConfig } from './core/config.js';
import type { DshBaseContext, TokenFitConfig, TokenFitStats } from './core/types.js';
export declare const name = "dsh-token-fit";
export { DEFAULT_CONFIG, normalizeConfig };
export declare function getDefaultStatsFilePath(): string;
export declare class HostStatsStore {
    readonly filePath: string;
    constructor(filePath?: string);
    read(): TokenFitStats;
    write(stats: TokenFitStats): void;
}
/**
 * DeepSeek Harness (Cordis) host-side plugin entry.
 *
 * Keeps zero context pollution: does NOT register any LLM tools or inject prompts
 * into conversation messages. Provides configuration validation and clean lifecycle
 * registration while the Web Client bundle (`./client`) mounts the right-sidebar UI.
 */
export declare function apply(ctx: DshBaseContext, rawConfig?: Partial<TokenFitConfig>): void;
export * from './core/types.js';
export * from './core/i18n.js';
export * from './core/exercises.js';
export * from './core/engine.js';
export * from './core/storage.js';
