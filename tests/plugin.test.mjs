import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it } from 'node:test';
import vm from 'node:vm';
import { apply as applyHost, DEFAULT_CONFIG, name, normalizeConfig } from '../dist/index.js';

describe('DeepSeek Harness plugin contract', () => {
  it('exports valid host Cordis plugin metadata and config normalization', () => {
    assert.equal(name, 'dsh-token-fit');
    const cfg = normalizeConfig({
      defaultMode: 'calf',
      defaultPosture: 'standing',
      defaultTheme: 'daylight',
      autoTriggerDelaySec: 3,
    });
    assert.equal(cfg.defaultMode, 'calf');
    assert.equal(cfg.defaultPosture, 'standing');
    assert.equal(cfg.defaultTheme, 'daylight');
    assert.equal(cfg.autoTriggerDelaySec, 3);
    assert.equal(cfg.defaultDurationSec, DEFAULT_CONFIG.defaultDurationSec);
    assert.equal(normalizeConfig({ defaultTheme: 'invalid' }).defaultTheme, 'auto');

    let disposed = false;
    let logged = '';
    applyHost(
      {
        logger: () => ({
          info: (msg) => {
            logged = String(msg);
          },
          warn: () => {},
        }),
        effect: (cb) => {
          const d = cb();
          if (typeof d === 'function') {
            d();
            disposed = true;
          }
        },
      },
      cfg,
    );
    assert.match(logged, /dsh-token-fit/);
    assert.equal(disposed, true);
  });

  it('registers client bundle through window.__ModuleLoader__.load and wires right-sidebar slots', () => {
    const clientBundlePath = resolve(process.cwd(), 'dist/client.js');
    const code = readFileSync(clientBundlePath, 'utf8');

    let registeredId = null;
    let registeredFactory = null;
    const sandbox = {
      window: {
        __ModuleLoader__: {
          load({ id, factory }) {
            registeredId = id;
            registeredFactory = factory;
          },
        },
      },
      console,
      setTimeout,
      clearTimeout,
    };
    vm.runInNewContext(code, sandbox);

    assert.equal(registeredId, 'dsh-token-fit');
    assert.equal(typeof registeredFactory, 'function');

    const fakeReact = {
      createElement: () => null,
      Fragment: Symbol('Fragment'),
      useEffect: () => {},
      useRef: () => ({ current: null }),
      useState: (v) => [v, () => {}],
      useSyncExternalStore: (_sub, getSnap) => getSnap(),
    };
    const clientExports = registeredFactory((mod) => {
      if (mod === 'react') return fakeReact;
      throw new Error(`Unexpected external import: ${mod}`);
    });

    assert.equal(clientExports.name, 'dsh-token-fit');
    assert.equal(typeof clientExports.apply, 'function');

    const registeredTabs = [];
    const registeredSlots = [];
    const disposers = [];
    let currentHostLocale = 'en';
    let registeredLocaleDicts = null;
    let localeListener = null;

    const mockCtx = {
      locale: {
        register: (ns, dicts) => {
          registeredLocaleDicts = { ns, dicts };
          return () => {};
        },
        bind: () => (key) => (key === '__lang' ? currentHostLocale : undefined),
        subscribe: (fn) => {
          localeListener = fn;
          return () => {};
        },
      },
      sidebarRightTabs: {
        register: (def) => {
          registeredTabs.push(def);
          return () => {};
        },
      },
      sidebarRight: {
        openTab: () => {},
        isExpanded: () => false,
        setExpanded: () => {},
      },
      slots: {
        inject: (_slot, cb) => cb(),
        register: (target, comp) => {
          registeredSlots.push({ target, comp });
          return () => {};
        },
      },
      effect: (cb) => {
        const d = cb();
        if (typeof d === 'function') disposers.push(d);
      },
    };

    clientExports.apply(mockCtx);

    assert.equal(registeredLocaleDicts.ns, 'dsh-token-fit');
    assert.ok(registeredLocaleDicts.dicts.zh && registeredLocaleDicts.dicts.en);
    assert.equal(registeredTabs.length, 1);
    assert.equal(registeredTabs[0].id, 'dsh-token-fit/panel');
    assert.equal(registeredTabs[0].kind, 'token-fit');
    assert.equal(registeredTabs[0].priority, 'extension');
    assert.equal(registeredTabs[0].guide[0].title(), 'TokenFit Desk Workouts');

    // Simulate live DSH locale switch en -> zh
    currentHostLocale = 'zh';
    if (localeListener) localeListener('zh');
    assert.equal(registeredTabs[0].guide[0].title(), 'TokenFit 工位微运动');

    const slotNames = registeredSlots.map((s) => s.target.name);
    assert.ok(slotNames.includes('sidebar.right.pane.tab'));
    assert.ok(slotNames.includes('conversation.session.header.utilities'));

    // Dispose cleanly
    for (const d of disposers) d();
  });

  it('mounts cleanly under strict Cordis 4 Proxy where uninjected ctx properties throw', () => {
    const clientBundlePath = resolve(process.cwd(), 'dist/client.js');
    const code = readFileSync(clientBundlePath, 'utf8');

    let registeredFactory = null;
    vm.runInNewContext(code, {
      window: {
        __ModuleLoader__: {
          load({ factory }) {
            registeredFactory = factory;
          },
        },
      },
      console,
      setTimeout,
      clearTimeout,
    });

    const fakeReact = {
      createElement: () => null,
      Fragment: Symbol('Fragment'),
      useEffect: () => {},
      useRef: () => ({ current: null }),
      useState: (v) => [v, () => {}],
      useSyncExternalStore: (_sub, getSnap) => getSnap(),
    };
    const clientExports = registeredFactory((mod) => {
      if (mod === 'react') return fakeReact;
      throw new Error(`Unexpected external import: ${mod}`);
    });

    const registeredTabs = [];
    const registeredSlots = [];
    let currentLang = 'en';
    let localeListener = null;
    let openedKind = null;

    const services = {
      slots: {
        inject: (_slot, cb) => cb(),
        register: (target, comp) => {
          registeredSlots.push({ target, comp });
          return () => {};
        },
      },
      locale: {
        register: (_ns, dicts) => {
          assert.deepEqual(Object.keys(dicts).sort(), ['en', 'zh']);
          return () => {};
        },
        bind: () => (key) => (key === '__lang' ? currentLang : undefined),
        getSnapshot: () => ({ active: currentLang }),
        subscribe: (fn) => {
          localeListener = fn;
          return () => {};
        },
      },
      sidebarRightTabs: {
        register: (def) => {
          registeredTabs.push(def);
          return () => {};
        },
      },
      sidebarRight: {
        openTab: (kind) => {
          openedKind = kind;
        },
        isExpanded: () => false,
        setExpanded: () => {},
      },
    };

    const makeStrictProxy = (allowedKeys) => {
      const allowed = new Set(allowedKeys);
      const base = {
        get: (key) => services[key],
        inject: (deps, cb) => {
          const childCtx = makeStrictProxy([...allowed, ...deps]);
          const disposer = cb(childCtx);
          return { dispose: () => typeof disposer === 'function' && disposer() };
        },
        effect: (cb) => cb(),
        on: () => () => {},
      };
      return new Proxy(base, {
        get(target, prop, receiver) {
          if (prop in target) return Reflect.get(target, prop, receiver);
          if (prop === 'config') return undefined;
          if (allowed.has(prop)) return services[prop];
          throw new Error(`Cordis strict error: "${String(prop)}" is not in inject`);
        },
      });
    };

    const strictCtx = makeStrictProxy(clientExports.inject ?? []);
    assert.doesNotThrow(() => clientExports.apply(strictCtx));

    assert.equal(registeredTabs.length, 1);
    assert.equal(registeredTabs[0].id, 'dsh-token-fit/panel');
    assert.equal(registeredTabs[0].guide[0].title(), 'TokenFit Desk Workouts');

    currentLang = 'zh';
    if (localeListener) localeListener('zh');
    assert.equal(registeredTabs[0].guide[0].title(), 'TokenFit 工位微运动');

    const slotNames = registeredSlots.map((s) => s.target.name);
    assert.ok(slotNames.includes('sidebar.right.pane.tab'));
    assert.ok(slotNames.includes('conversation.session.header.utilities'));
    assert.equal(openedKind, null);
  });
});
