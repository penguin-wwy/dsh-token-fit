# dsh-token-fit

**English** | [简体中文](./README.zh.md)

> **Can't take a Big Sleep at your desk? Try micro-workouts (TokenFit) — save your best physical shape for stronger future models.**  
> A native right-sidebar rhythm micro-workout plugin for [DeepSeek Harness (`dsh`)](https://github.com/deepseek-ai/deepseek-harness) — turn every Agent thinking cycle into stealth **Kegel, calf raises, leg stretches, or neck relief**, backed by a **one-key SysMon Telemetry disguise** that fools anyone walking past your desk.

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-34d399.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-58a6ff.svg)](https://nodejs.org/)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Web%20Plugin-6ee7b7.svg)](https://github.com/deepseek-ai/deepseek-harness)

![dsh-token-fit English preview](./docs/assets/preview.en.gif)

---

## Why TokenFit?

Because during work hours at your desk, **you can't actually lie down for a Big Sleep.**

Every day, you hand a task to your coding Agent and watch it spend 2–3 minutes `thinking...`, `tool calling...`, and `running tests...`. Staring passively at streaming logs ruins your neck, lower back, and circulation — you don't want to greet the next frontier model with a herniated disc.

**`dsh-token-fit` turns Agent wait time into compounding physical health:**

- **Tokens Burn, You Level Up**: When an Agent run lasts longer than your threshold, the right sidebar pops open automatically for a guided 1–3 minute rhythm workout — and settles with a *Compute × Health Sync* summary card (*"Used 14.2k Tokens while completing 24 reps"*) as soon as the Agent finishes.
- **Zero Context Pollution**: Runs natively in the right sidebar without covering code or chat, and **never injects a single byte into LLM `messages`** — zero extra token spend, zero awkward traces in conversation history.
- **Portable Human Assets**: Frameworks churn and prompts go stale, but a strong pelvic core, active soleus blood flow, and tension-free traps are **100% portable across every future model release**.

---

## Killer Feature: One-Key Geek Stealth Mode (`S`) — Zero Office Awkwardness

> **The hardest part of doing Kegel exercises or desk stretches at work isn't stamina — it's your manager walking behind your monitor.**

Hit **`S`** (or click the prominent **Stealth** button on the top bar), and `dsh-token-fit` transforms in **10 milliseconds** into an ultra-convincing **low-level system profiler (`SysMon Telemetry`)**:

![dsh-token-fit Geek Stealth Telemetry skin](./docs/assets/stealth.en.png)

| Normal Workout View | Press `S` → Geek Stealth Telemetry | What Your Boss Thinks You're Doing |
| :--- | :--- | :--- |
| Header: `TokenFit · Stealth Kegel` | **`[SysMon] Heap & GC`** | Monitoring heap pressure & GC pauses |
| Vibrant workout palette | **Crisp blue-slate engineering telemetry UI** | Inspecting a serious runtime profiler |
| Side + Front dual-angle stickman | **Live scrolling Telemetry Sparkline** | Watching CPU / memory jitter live |
| Notes: `Pulse` / `Hold & Lift` / `Peak Hold` | **`MINOR_GC` / `FULL_GC_LOCK` / `DMA_HOLD`** | Debugging `gc_pause: 1.1ms` & `iops: 6.2k` |
| Cue: `Chin Tuck · drop shoulder tension` | **`CORE_COOL · thermal_throttle: -6°C`** | Checking thermal throttling curves |
| Rank: `Pelvic Legend` / `Calf Pump King` | **`L5 COMPACT_MAX`** | Validating L5 heap compaction stability |

- **Same Rhythm, Zero Suspicion**: Every beat, hold-bar countdown, and breathing cue stays **100% intact** under the hood — you quietly nail a 5-second core lift on `FULL_GC_LOCK` while passing teammates admire your dedication to profiling live memory metrics while waiting for the Agent.
- **Instant Boss Key (`Esc`)**: Someone stops right behind your chair to point at your screen? Tap **`Esc`** to instantly halt the session, mute audio, and collapse the right sidebar cleanly.
- **Born in Stealth**: Desk facing an open hallway? Set `stealthModeDefault: true` in `cordis.patch.yml` so the plugin always boots straight into `[SysMon] Telemetry`.

---

## Built for Real Desk Ergonomics

- **4 Micro-Workout Modes with Genuinely Distinct Physiological Rhythms**: No copy-pasted metronome — every workout has its own BPM, track scroll speed, hold countdown, and Web Audio pitch profile:

  | Mode | Seated Movements | Standing Movements | Tempo / BPM | Stealth Disguise (`S`) |
  | :--- | :--- | :--- | :---: | :--- |
  | **🎵 Kegel (`kegel`)** | Phased: 3s warmup → 6× 0.4s crisp pulses → 5s deep lifts | Subtle standing core brace + phased pelvic lifts | **120** (fast/slow twitch) | `[SysMon] Heap & GC` |
  | **🦶 Calf Raise (`calf`)** | 10-rep steady soleus pump sets + 4s peak hold | 8-rep controlled bodyweight raises + 5s top pause | **92 / 76** (seated / standing) | `[SysMon] I/O Pump` |
  | **🦵 Leg Stretch (`stretch`)** | Ankle warmup + 8–10s alternating straight-leg holds | Hip warmup + 8–10s alternating standing quad curls | **60** (calm static hold) | `[SysMon] Page Align` |
  | **🧘 Neck Relief (`neck`)** | 2.5s inhale shrugs + 6s chin-tuck holds + 4s exhale | 2.5s inhale shrugs + 6s chest opener + 4s exhale | **56** (breath-paced) | `[SysMon] CPU Yield` |

- **Simultaneous Side + Front Dual-Angle Stickman SVG**: Every movement renders synchronized **side-profile and front-facing** stickman animations so posture, shoulder drops, and left/right alternating leg stretches are crystal clear at a glance.
- **Seated / Standing Posture Hot-Switch (`P`)**: Built for both regular chairs and standing desks. Stand up mid-workout and press `P` — your timer and beat keep flowing while cues, tempo, and dual-angle stickman animations adapt live.

---

## Quick Install

### One-Line Install from GitHub (Recommended)

Prebuilt host and browser bundles are committed in `dist/`, so you can install straight from GitHub with zero local build step:

```bash
# Desktop profile
dsh plugin --profile desktop add github:penguin-wwy/dsh-token-fit

# Web profile
dsh plugin --profile web add github:penguin-wwy/dsh-token-fit
```

Restart DeepSeek Harness, then click **🎵 TokenFit** in the session top bar or pick **TokenFit Desk Workouts** from the right sidebar guide page.

### Install from Source (Local Development)

> Prerequisites: Node.js `>= 20`.

```bash
git clone https://github.com/penguin-wwy/dsh-token-fit.git
cd dsh-token-fit
npm install
npm run build
dsh plugin --profile desktop add "link:$(pwd)"
```

> Updating later: re-run the `dsh plugin ... add` command above, or for a linked local clone run `git pull && npm install && npm run build` and reload/restart DeepSeek Harness.

---

## Shortcuts & Commands

| Shortcut | Action |
| :--- | :--- |
| `S` | **One-Key Stealth**: Toggle `SysMon Telemetry` disguise in 10ms |
| `Esc` | **Boss Key**: Stop, mute, and collapse the sidebar immediately |
| `P` | Hot-switch **Seated / Standing** posture |
| `Space` | Pause / Resume active session |
| `M` | Toggle Web Audio beat cue |

Built-in command parser (`parseSlashCommand`) also supports `/kegel 2m`, `/calf stand 1m`, `/stretch`, `/neck sit`, `/stand`, and `/sit`.

---

## Configuration (`cordis.patch.yml`)

Override defaults in your profile's `cordis.patch.yml` (open-plan office? Set `stealthModeDefault: true` to boot straight into `[SysMon] Telemetry`):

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
        stealthModeDefault: false # true = always start in [SysMon] Telemetry skin
        soundEnabled: false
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

Pull requests for new desk micro-workout modes (e.g., eye rest, wrist stretch, box breathing) are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE) (`LicenseRef-MITNC-1.0`)
