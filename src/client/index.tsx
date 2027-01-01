import React from 'react';
import { DEFAULT_CONFIG, normalizeConfig } from '../core/config.js';
import { detectBrowserLocale, EN_UI, normalizeLocale, t, ZH_UI } from '../core/i18n.js';
import type { DshClientContext, LocaleId, TokenFitConfig } from '../core/types.js';
import { HeaderLauncher } from './components/HeaderLauncher.js';
import { TokenFitPanel } from './components/TokenFitPanel.js';
import { TokenFitClientStore } from './store.js';
import { mountTokenFitStyles } from './styles.js';

export const name = 'dsh-token-fit';
export const TAB_ID = 'dsh-token-fit/panel';
export const TAB_KIND = 'token-fit';
export const LOCALE_NS = 'dsh-token-fit';

export const inject = ['slots'];

/**
 * Safely read an optional Cordis service without triggering Cordis 4's strict
 * uninjected-property proxy error: always prefer `ctx.get(key)` before direct property access.
 */
function safeGetService<T>(
  ctx: DshClientContext | undefined,
  key: 'locale' | 'slots' | 'sidebarRight' | 'sidebarRightTabs',
): T | undefined {
  if (!ctx) return undefined;
  try {
    if (typeof ctx.get === 'function') {
      const svc = ctx.get<T>(key);
      if (svc !== undefined) return svc;
    }
  } catch {
    // Fall through to direct property access.
  }
  try {
    return ctx[key] as T | undefined;
  } catch {
    return undefined;
  }
}

function toDisposer(handle: unknown): (() => void) | null {
  if (typeof handle === 'function') return handle as () => void;
  if (handle && typeof handle === 'object' && 'dispose' in handle) {
    const dispose = (handle as { dispose?: unknown }).dispose;
    if (typeof dispose === 'function') {
      return () => {
        dispose.call(handle);
      };
    }
  }
  return null;
}

/**
 * DeepSeek Harness Web Client plugin entry (`./client`).
 *
 * Mounts into:
 * 1. Right Sidebar Tab Registry (`ctx.sidebarRightTabs` + `sidebar.right.pane.tab` slot)
 * 2. Session Header Utilities Launcher (`conversation.session.header.utilities` slot)
 * 3. Host Locale Service (`ctx.get('locale')`) for automatic live zh / en switching
 */
export function apply(ctx: DshClientContext, rawConfig?: Partial<TokenFitConfig>): void {
  const config = normalizeConfig(rawConfig ?? ctx.config ?? DEFAULT_CONFIG);
  if (!config.enabled) return;

  const getSidebarRight = () =>
    safeGetService<DshClientContext['sidebarRight']>(ctx, 'sidebarRight');
  const getSidebarRightTabs = () =>
    safeGetService<DshClientContext['sidebarRightTabs']>(ctx, 'sidebarRightTabs');
  const getSlots = () => safeGetService<DshClientContext['slots']>(ctx, 'slots');
  const getLocaleService = () => safeGetService<DshClientContext['locale']>(ctx, 'locale');

  const cleanupCallbacks: Array<() => void> = [];
  const trackDisposer = (handle: unknown) => {
    const fn = toDisposer(handle);
    if (fn) cleanupCallbacks.push(fn);
  };

  // 1. Register i18n dictionaries with DSH locale service (fully isolated so it can never block UI mount)
  const localeService = getLocaleService();
  let boundLocale: ((key: string) => string | undefined) | null = null;

  if (localeService?.register) {
    try {
      trackDisposer(localeService.register(LOCALE_NS, { zh: ZH_UI, en: EN_UI }));
      if (typeof localeService.bind === 'function') {
        boundLocale = localeService.bind(LOCALE_NS);
      }
    } catch (err) {
      console.warn('[dsh-token-fit] Failed to register locale dictionary:', err);
    }
  }

  const readCurrentLocale = (): LocaleId => {
    try {
      const fromBound = boundLocale?.('__lang');
      if (fromBound === 'en' || fromBound === 'zh') return fromBound;
      const snap = localeService?.getSnapshot?.();
      const fromSvc =
        snap?.active ??
        snap?.locale ??
        localeService?.getLocale?.() ??
        localeService?.current ??
        localeService?.locale;
      if (fromSvc) return normalizeLocale(fromSvc);
    } catch {
      // Ignore read errors and fall back to browser/DOM locale.
    }
    return detectBrowserLocale();
  };

  const openPanel = () => {
    try {
      const sidebarRight = getSidebarRight();
      sidebarRight?.openTab?.(TAB_KIND, { revealIfOpened: true });
      if (sidebarRight?.isExpanded && !sidebarRight.isExpanded()) {
        sidebarRight.setExpanded?.(true);
      }
    } catch (err) {
      console.warn('[dsh-token-fit] Failed to open right sidebar tab:', err);
    }
  };

  const closePanel = () => {
    try {
      const sidebarRight = getSidebarRight();
      if (sidebarRight?.isExpanded?.()) {
        sidebarRight.setExpanded?.(false);
      }
    } catch {
      // Ignore close errors.
    }
  };

  const store = new TokenFitClientStore(config, {
    initialLocale: readCurrentLocale(),
    onRequestOpenSidebar: openPanel,
    onRequestCloseSidebar: closePanel,
  });

  const syncLocale = () => {
    store.setLocale(readCurrentLocale());
  };

  // Subscribe to DSH locale switches defensively
  try {
    if (localeService?.subscribe) {
      trackDisposer(localeService.subscribe(syncLocale));
    }
    if (localeService?.onChange) {
      trackDisposer(localeService.onChange(syncLocale));
    }
    if (typeof ctx.on === 'function') {
      trackDisposer(ctx.on('locale/change', syncLocale));
      trackDisposer(ctx.on('locale/changed', syncLocale));
      trackDisposer(ctx.on('locale.change', syncLocale));
    }
  } catch (err) {
    console.warn('[dsh-token-fit] Locale subscription failed:', err);
  }

  try {
    if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
      const observer = new MutationObserver(syncLocale);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang'],
      });
      cleanupCallbacks.push(() => observer.disconnect());
    }
    if (typeof window !== 'undefined' && typeof window.setInterval === 'function') {
      // Periodic lightweight check catches DSH store-driven locale switches that do not mutate <html lang>
      const timer = window.setInterval(syncLocale, 1000);
      cleanupCallbacks.push(() => window.clearInterval(timer));
    }
  } catch {
    // Ignore non-browser test environments.
  }

  const disposeStyles = mountTokenFitStyles();

  const PanelComponent: React.FC = () => React.createElement(TokenFitPanel, { store });
  const LauncherComponent: React.FC = () =>
    React.createElement(HeaderLauncher, { store, onOpen: openPanel });
  const GuideIcon = () =>
    React.createElement(
      'svg',
      {
        viewBox: '0 0 24 24',
        width: 16,
        height: 16,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      },
      React.createElement('path', { d: 'M3 13h4l3-7 4 12 3-5h4' }),
    );

  const registerTabs = (targetCtx: DshClientContext) => {
    try {
      const tabs =
        safeGetService<DshClientContext['sidebarRightTabs']>(targetCtx, 'sidebarRightTabs') ??
        getSidebarRightTabs();
      if (!tabs?.register) return () => {};
      const disposeTab = tabs.register({
        id: TAB_ID,
        kind: TAB_KIND,
        priority: 'extension',
        patterns: ['dsh-resource://token-fit/**'],
        title: () => {
          const snap = store.getSnapshot();
          return snap.prefs.stealth
            ? t(snap.locale, 'tabTitleStealth')
            : t(snap.locale, 'tabTitle');
        },
        guide: [
          {
            id: TAB_KIND,
            order: 420,
            title: () => t(readCurrentLocale(), 'guideTitle'),
            description: () => t(readCurrentLocale(), 'guideDesc'),
            icon: GuideIcon,
          },
        ],
      });
      return toDisposer(disposeTab) ?? (() => {});
    } catch (err) {
      console.warn('[dsh-token-fit] Failed to register right-sidebar tab:', err);
      return () => {};
    }
  };

  const registerSlots = (targetCtx: DshClientContext) => {
    const disposers: Array<() => void> = [];
    const slots = safeGetService<DshClientContext['slots']>(targetCtx, 'slots') ?? getSlots();

    if (slots?.register) {
      try {
        const mountTabSlot = () =>
          slots.register(
            { name: 'sidebar.right.pane.tab', key: TAB_ID, order: 100 },
            PanelComponent,
          );
        const disposeTabSlot = toDisposer(
          slots.inject ? slots.inject('sidebar.right.pane.tab', mountTabSlot) : mountTabSlot(),
        );
        if (disposeTabSlot) disposers.push(disposeTabSlot);
      } catch (err) {
        console.warn('[dsh-token-fit] Failed to mount sidebar.right.pane.tab slot:', err);
      }

      try {
        const mountHeaderSlot = () =>
          slots.register(
            {
              name: 'conversation.session.header.utilities',
              id: 'dsh-token-fit/launcher',
              order: 90,
            },
            LauncherComponent,
          );
        const disposeHeaderSlot = toDisposer(
          slots.inject
            ? slots.inject('conversation.session.header.utilities', mountHeaderSlot)
            : mountHeaderSlot(),
        );
        if (disposeHeaderSlot) disposers.push(disposeHeaderSlot);
      } catch (err) {
        console.warn(
          '[dsh-token-fit] Failed to mount conversation.session.header.utilities slot:',
          err,
        );
      }
    }

    return () => {
      for (const d of disposers) {
        try {
          d();
        } catch {
          // Ignore individual teardown errors.
        }
      }
    };
  };

  // Optional session status listener for Auto-Companion mode
  const handleSessionStatus = (payload: unknown) => {
    if (!payload || typeof payload !== 'object') return;
    const status = (payload as { status?: string }).status;
    if (status === 'running' || status === 'streaming' || status === 'thinking') {
      store.notifyAgentStatus(true);
    } else if (status === 'idle' || status === 'completed' || status === 'stopped') {
      const tokens = (payload as { tokensUsed?: string }).tokensUsed ?? null;
      store.notifyAgentStatus(false, tokens);
    }
  };

  try {
    if (typeof ctx.on === 'function') {
      trackDisposer(ctx.on('session.status', handleSessionStatus));
      trackDisposer(ctx.on('session/status', handleSessionStatus));
    }
  } catch {
    // Ignore optional event hook failures.
  }

  cleanupCallbacks.push(registerSlots(ctx));

  if (typeof ctx.inject === 'function') {
    trackDisposer(
      ctx.inject(['sidebarRightTabs'], (readyCtx) => {
        const disposeTab = registerTabs(readyCtx);
        if (typeof readyCtx.effect === 'function') {
          readyCtx.effect(() => disposeTab, 'dsh-token-fit: sidebar tab');
          return;
        }
        return disposeTab;
      }),
    );
  } else {
    cleanupCallbacks.push(registerTabs(ctx));
  }

  const disposeAll = () => {
    for (const fn of cleanupCallbacks) {
      try {
        fn();
      } catch {
        // Ignore teardown errors.
      }
    }
    store.dispose();
    disposeStyles();
  };

  if (typeof ctx.effect === 'function') {
    ctx.effect(() => disposeAll, 'dsh-token-fit client lifecycle');
  }
}

export { TokenFitPanel, HeaderLauncher, TokenFitClientStore };
