import type { ThemeId, TokenFitConfig } from './types.js';
export declare const THEME_ORDER: ThemeId[];
export declare function isThemeId(value: unknown): value is ThemeId;
export declare const DEFAULT_CONFIG: TokenFitConfig;
export declare function normalizeConfig(raw?: Partial<TokenFitConfig>): TokenFitConfig;
