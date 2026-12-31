# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-31

### Added
- Initial open-source release of `dsh-token-fit` for DeepSeek Harness (`dsh`).
- Dual-face Cordis plugin architecture: Node host entry (`dist/index.js`) and lazy browser module (`dist/client.js` via `window.__ModuleLoader__.load`).
- Right sidebar tab registration (`dsh-token-fit/panel` in `sidebar.right.pane.tab`) and session header quick launcher (`conversation.session.header.utilities`).
- 4 desk micro-workout modes (`kegel`, `calf`, `stretch`, `neck`) across both `seated` and `standing` postures with live hot-switching (`P`).
- Custom seated and standing desk stickman SVG animations plus Geek Stealth Telemetry mode (`S`) and Boss Key (`Esc`).
- Zero-asset Web Audio beat cues (`M`), daily rollover & streak persistence, and Agent Auto-Companion lifecycle hooks.
- Standalone offline browser preview (`demo/index.html`), unit/contract test suite (`node:test`), and GitHub Actions CI workflow.
