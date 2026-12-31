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
 * DeepSeek Harness Web Client plugin entry (`./client`).
 *
 * Mounts into:
 * 1. Right Sidebar Tab Registry (`ctx.sidebarRightTabs` + `sidebar.right.pane.tab` slot)
 * 2. Session Header Utilities Launcher (`conversation.session.header.utilities` slot)
 * 3. Host Locale Service (`ctx.locale`) for automatic live zh / en switching
 */
export function apply(ctx: DshClientContext, rawConfig?: Partial<TokenFitConfig>): void {
  const config = normalizeConfig(rawConfig ?? ctx.config ?? DEFAULT_CONFIG);
  if (!config.enabled) return;

  const getSidebarRight = () =>
    ctx.sidebarRight ?? (ctx.get?.('sidebarRight') as DshClientContext['sidebarRight']);
  const getSidebarRightTabs = () =>
    ctx.sidebarRightTabs ??
    (ctx.get?.('sidebarRightTabs') as DshClientContext['sidebarRightTabs']);
  const getSlots = () => ctx.slots ?? (ctx.get?.('slots') as DshClientContext['slots']);
  const getLocaleService = () =>
    ctx.locale ?? (ctx.get?.('locale') as DshClientContext['locale']);

  const cleanupCallbacks: Array<() => void> = [];

  // 1. Register i18n dictionaries with DSH locale service and resolve active language
  const localeService = getLocaleService();
  let boundLocale: ((key: string) => string | undefined) | null = null;

  if (localeService?.register) {
    try {
      const disposeDict = localeService.register(LOCALE_NS, {
        zh: ZH_UI,
        'zh-CN': ZH_UI,
        en: EN_UI,
        'en-US': EN_UI,
      });
      if (typeof disposeDict === 'function') cleanupCallbacks.push(disposeDict);
      if (typeof localeService.bind === 'function') {
        boundLocale = localeService.bind(LOCALE_NS);
      }
    } catch {
      // Fall back gracefully to browser/DOM locale detection.
    }
  }

  const readCurrentLocale = (): LocaleId => {
    try {
      const fromBound = boundLocale?.('__lang');
      if (fromBound === 'en' || fromBound === 'zh') return fromBound;
      const fromSvc =
        localeService?.getLocale?.() ?? localeService?.current ?? localeService?.locale;
      if (fromSvc) return normalizeLocale(fromSvc);
    } catch {
      // Ignore read errors.
    }
    return detectBrowserLocale();
  };

  const openPanel = () => {
    const sidebarRight = getSidebarRight();
    sidebarRight?.openTab?.(TAB_KIND, { revealIfOpened: true });
    if (sidebarRight?.isExpanded && !sidebarRight.isExpanded()) {
      sidebarRight.setExpanded?.(true);
    }
  };

  const closePanel = () => {
    const sidebarRight = getSidebarRight();
    if (sidebarRight?.isExpanded?.()) {
      sidebarRight.setExpanded?.(false);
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

  // Subscribe to DSH locale switches via every available signal (service callback, Cordis event, <html lang>)
  if (localeService?.subscribe) {
    const unsub = localeService.subscribe(syncLocale);
    if (typeof unsub === 'function') cleanupCallbacks.push(unsub);
  }
  if (localeService?.onChange) {
    const unsub = localeService.onChange(syncLocale);
    if (typeof unsub === 'function') cleanupCallbacks.push(unsub);
  }
  if (ctx.on) {
    const offL1 = ctx.on('locale/change', syncLocale);
    const offL2 = ctx.on('locale/changed', syncLocale);
    const offL3 = ctx.on('locale.change', syncLocale);
    if (typeof offL1 === 'function') cleanupCallbacks.push(offL1);
    if (typeof offL2 === 'function') cleanupCallbacks.push(offL2);
    if (typeof offL3 === 'function') cleanupCallbacks.push(offL3);
  }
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
    const tabs =
      targetCtx.sidebarRightTabs ??
      (targetCtx.get?.('sidebarRightTabs') as DshClientContext['sidebarRightTabs']) ??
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
    return typeof disposeTab === 'function' ? disposeTab : () => {};
  };

  const registerSlots = (targetCtx: DshClientContext) => {
    const disposers: Array<() => void> = [];
    const slots = targetCtx.slots ?? getSlots();

    if (slots?.register) {
      const mountTabSlot = () =>
        slots.register({ name: 'sidebar.right.pane.tab', key: TAB_ID, order: 100 }, PanelComponent);
      const disposeTabSlot = slots.inject
        ? slots.inject('sidebar.right.pane.tab', mountTabSlot)
        : mountTabSlot();
      if (typeof disposeTabSlot === 'function') disposers.push(disposeTabSlot);

      const mountHeaderSlot = () =>
        slots.register(
          {
            name: 'conversation.session.header.utilities',
            id: 'dsh-token-fit/launcher',
            order: 90,
          },
          LauncherComponent,
        );
      const disposeHeaderSlot = slots.inject
        ? slots.inject('conversation.session.header.utilities', mountHeaderSlot)
        : mountHeaderSlot();
      if (typeof disposeHeaderSlot === 'function') disposers.push(disposeHeaderSlot);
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

  if (ctx.on) {
    const off1 = ctx.on('session.status', handleSessionStatus);
    const off2 = ctx.on('session/status', handleSessionStatus);
    if (typeof off1 === 'function') cleanupCallbacks.push(off1);
    if (typeof off2 === 'function') cleanupCallbacks.push(off2);
  }

  cleanupCallbacks.push(registerSlots(ctx));

  if (ctx.inject) {
    const disposeTabs = ctx.inject(['sidebarRightTabs'], (readyCtx) => registerTabs(readyCtx));
    if (typeof disposeTabs === 'function') cleanupCallbacks.push(disposeTabs);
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

  if (ctx.effect) {
    ctx.effect(() => disposeAll, 'dsh-token-fit client lifecycle');
  }
}

export { TokenFitPanel, HeaderLauncher, TokenFitClientStore };
