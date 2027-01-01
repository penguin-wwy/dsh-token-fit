import type { DshClientContext, TokenFitConfig } from '../core/types.js';
import { HeaderLauncher } from './components/HeaderLauncher.js';
import { TokenFitPanel } from './components/TokenFitPanel.js';
import { TokenFitClientStore } from './store.js';
export declare const name = "dsh-token-fit";
export declare const TAB_ID = "dsh-token-fit/panel";
export declare const TAB_KIND = "token-fit";
export declare const LOCALE_NS = "dsh-token-fit";
export declare const inject: string[];
/**
 * DeepSeek Harness Web Client plugin entry (`./client`).
 *
 * Mounts into:
 * 1. Right Sidebar Tab Registry (`ctx.sidebarRightTabs` + `sidebar.right.pane.tab` slot)
 * 2. Session Header Utilities Launcher (`conversation.session.header.utilities` slot)
 * 3. Host Locale Service (`ctx.get('locale')`) for automatic live zh / en switching
 */
export declare function apply(ctx: DshClientContext, rawConfig?: Partial<TokenFitConfig>): void;
export { TokenFitPanel, HeaderLauncher, TokenFitClientStore };
