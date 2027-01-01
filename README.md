# dsh-token-fit

**English** | [简体中文](./README.zh.md)

> **Turn Agent wait time into rhythm micro-workouts.**  
> A right-sidebar desk workout plugin for [DeepSeek Harness (`dsh`)](https://github.com/deepseek-ai/deepseek-harness) — zero context pollution, seated & standing posture hot-switch, 4 workout modes, adaptive skin & multi-theme support, live `en`/`zh` locale switching, and geek stealth telemetry mode.

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-34d399.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-58a6ff.svg)](https://nodejs.org/)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Web%20Plugin-6ee7b7.svg)](https://github.com/deepseek-ai/deepseek-harness)

![dsh-token-fit English preview](./docs/assets/preview.en.gif)

---

## Features

- **Native Right-Sidebar & Header Integration**: Registers a dedicated per-session right-sidebar tab (`dsh-token-fit/panel` via `@deepseek-ai/dsh-client-ui-sidebar-right`) and a compact top-bar launcher (`conversation.session.header.utilities`) without obstructing code or chat streams.
- **Zero Context Pollution**: All UI rendering, rhythm state, and workout stats remain strictly local — nothing is ever injected into LLM prompts or conversation `messages`.
- **Seated / Standing Posture Hot-Switch (`P`)**: Tailored for both regular desks and standing desks. Switching posture mid-session keeps your timer and beat running smoothly while updating cues, notes, and stickman animations live.
- **4 Desk Micro-Workout Modes**:

  | Mode | Seated Movements | Standing Movements | Tempo / BPM | Stealth Skin (`S`) |
  | :--- | :--- | :--- | :---: | :--- |
  | **🎵 Kegel (`kegel`)** | Phased: 3s warmup → 0.4s bursts → 5s lifts | Subtle core brace + phased pelvic lifts | 120 | `[SysMon] Heap & GC` |
  | **🦶 Calf Raise (`calf`)** | 10-rep steady pump sets + 4s peak hold | 8-rep controlled raises + 5s top pause | 92 / 76 | `[SysMon] I/O Pump` |
  | **🦵 Leg Stretch (`stretch`)** | Ankle warmup + 8–10s alternating leg holds | Hip warmup + 8–10s alternating quad curls | 60 | `[SysMon] Page Align` |
  | **🧘 Neck Relief (`neck`)** | 2.5s inhale shrugs + 6s chin-tuck holds | 2.5s shrugs + 6s standing chest opener | 56 | `[SysMon] CPU Yield` |

- **Adaptive Host Skins & Multi-Theme Support**: Defaults to **Auto Skin** — seamlessly inheriting DeepSeek Harness Light/Dark themes and `skin-center` custom wallpaper frosted-glass aesthetics (`backdrop-filter`), plus 3 built-in themes (**Aurora**, **Daylight**, **Midnight**).
- **Live Bilingual (`en` / `zh`) Switching**: Integrates with `@deepseek-ai/dsh-client-locale` and ships `locale/{en,zh}.json` metadata so the panel, falling notes, rank titles, and plugin manager entries automatically follow DeepSeek Harness's active language.
- **Auto-Companion on Long Agent Runs**: Optionally opens and starts a rhythm workout during long Agent thinking/tool turns and settles automatically once finished.
- **Geek Stealth Telemetry (`S`) & Boss Key (`Esc`)**: Prominent 4-button top control bar (`Theme` / `Pose` / `Stealth` / `Audio`); press `S` to disguise the panel as a live `SysMon` telemetry chart, or `Esc` to stop and collapse immediately.
- **Zero-Asset Web Audio Beat Cues (`M`)**: Silent visual guidance by default; press `M` for subtle synthesized sine-wave beat cues.

---

## Quick Install

### Install into DeepSeek Harness

```bash
# Install into the desktop or web profile from a local clone
dsh plugin --profile desktop add link:/path/to/dsh-token-fit
# or for the web profile:
dsh plugin --profile web add /path/to/dsh-token-fit

# Or install directly from Git
dsh plugin --profile desktop add git+https://github.com/penguin-wwy/dsh-token-fit.git
```

Reload or restart DeepSeek Harness, then click **🎵 TokenFit** in the session top bar or select **TokenFit Desk Workouts** from the right sidebar guide page.

### Offline Browser Demo

Open [`demo/index.html?lang=en`](./demo/index.html) (or [`demo/index.html`](./demo/index.html) for Chinese) directly in any modern browser — no build step or server required.

---

## Shortcuts & Commands

| Shortcut | Action |
| :--- | :--- |
| `P` | Hot-switch **Seated / Standing** posture |
| `Space` | Pause / Resume active session |
| `S` | Toggle **Geek Stealth Skin (SysMon Telemetry)** |
| `M` | Toggle Web Audio beat cue |
| `Esc` | **Boss Key**: Stop and collapse immediately |

Built-in command parser (`parseSlashCommand`) also supports `/kegel 2m`, `/calf stand 1m`, `/stretch`, `/neck sit`, `/stand`, and `/sit`.

---

## Configuration (`cordis.patch.yml`)

Override defaults in your profile's `cordis.patch.yml`:

```yaml
- insert:
    - id: dsh-token-fit
      name: dsh-token-fit
      config:
        enabled: true
        autoCompanion: true
        autoTriggerDelaySec: 5
        defaultMode: kegel       # kegel | calf | stretch | neck
        defaultPosture: seated   # seated | standing
        defaultTheme: auto       # auto | aurora | daylight | midnight
        defaultDurationSec: 120
        stealthModeDefault: false
        soundEnabled: false
```

---

## Repository Layout

```text
dsh-token-fit/
├── cordis.patch.yml              # DeepSeek Harness Cordis bundle patch
├── package.json                  # npm & DSH dual-face plugin manifest (dsh.bundle / dsh.client)
├── icon.svg                      # Plugin icon for DSH plugin manager
├── locale/                       # Plugin manager metadata translations (en.json / zh.json)
├── scripts/build.mjs             # esbuild dual build (Node ESM host + __ModuleLoader__ web client)
├── src/
│   ├── index.ts                  # Host (Node / Cordis) entry
│   ├── core/                     # Pure logic: exercises, i18n, rhythm engine, audio, storage, config
│   └── client/                   # Web Client entry, right-sidebar React UI, stickman SVGs & skin CSS
├── tests/                        # Unit & DSH loader contract tests (node:test)
├── demo/index.html               # Zero-dependency interactive browser demo
├── docs/assets/                  # Localized preview GIFs (preview.en.gif / preview.zh.gif)
└── .github/workflows/ci.yml      # GitHub Actions CI (typecheck + build + test)
```

---

## Development

```bash
npm install
npm run typecheck   # Strict TypeScript check
npm run build       # Build dist/index.js, dist/index.d.ts, and dist/client.js
npm test            # Run all unit & DSH contract tests
npm run verify      # Run typecheck + build + test
```

## Contributing

Pull requests for new desk micro-workout modes (e.g., eye rest, wrist stretch) are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE) (`LicenseRef-MITNC-1.0`)
