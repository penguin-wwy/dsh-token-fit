const STYLE_ELEMENT_ID = 'dsh-token-fit-styles';

const SKIN_SELECTOR =
  ':where([data-dsh-skin], [data-dsh-custom-theme], [data-dsh-backdrop-active], [data-we-wallpaper])';

const STYLES_CSS = `
/* ===== Base: Auto Theme (Inherits DSH Light / Dark / Custom Skins) ===== */
.dsh-tf-root {
  --tf-bg: var(--dsw-alias-bg-base, transparent);
  --tf-surface: var(--dsw-alias-bg-layer-1, rgba(127, 127, 127, 0.08));
  --tf-surface-2: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.14));
  --tf-surface-inset: color-mix(in srgb, var(--dsw-alias-bg-layer-2, #0b1017) 70%, transparent);
  --tf-border: var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.22));
  --tf-border-strong: var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.34));
  --tf-text: var(--dsw-alias-label-primary, #e2e8f0);
  --tf-text-dim: var(--dsw-alias-label-secondary, #94a3b8);
  --tf-muted: var(--dsw-alias-label-tertiary, #64748b);
  --tf-accent: var(--dsw-alias-brand-primary, #10b981);
  --tf-accent-strong: color-mix(in srgb, var(--tf-accent) 82%, white);
  --tf-accent-dim: color-mix(in srgb, var(--tf-accent) 14%, transparent);
  --tf-accent-dim-strong: color-mix(in srgb, var(--tf-accent) 26%, transparent);
  --tf-accent-glow: color-mix(in srgb, var(--tf-accent) 36%, transparent);
  --tf-accent-fg: var(--dsw-alias-label-primary-foreground, #ffffff);
  --tf-track-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-1, #090d14) 84%, var(--tf-text) 3%);
  --tf-track-grid: color-mix(in srgb, var(--tf-text) 5%, transparent);
  --tf-card-shadow: 0 2px 10px color-mix(in srgb, black 6%, transparent);
  --tf-blur: 0px;
  --tf-radius: var(--dsw-radius-md, 10px);
  --tf-mono: var(--ds-font-family-code, "JetBrains Mono", "Fira Code", "SFMono-Regular", Consolas, Menlo, monospace);
  --tf-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;

  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  background: var(--tf-bg);
  color: var(--tf-text);
  font-family: var(--tf-sans);
  font-size: 13px;
  line-height: 1.45;
  overflow: hidden;
  box-sizing: border-box;
  position: relative;
}

/* ===== Skin-Center / Custom Backdrop Frosted Glass Adaptation ===== */
${SKIN_SELECTOR} .dsh-tf-root[data-tf-theme="auto"] {
  --tf-blur: var(--dsh-skin-bubble-blur, 14px);
  --tf-bg: transparent;
  --tf-surface: color-mix(in srgb, var(--dsw-alias-bg-layer-1, Canvas) 68%, transparent);
  --tf-surface-2: color-mix(in srgb, var(--dsw-alias-bg-layer-2, Canvas) 78%, transparent);
  --tf-surface-inset: color-mix(in srgb, var(--dsw-alias-bg-layer-1, Canvas) 52%, transparent);
  --tf-track-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-1, Canvas) 64%, transparent);
  --tf-border: color-mix(in srgb, var(--tf-text) 16%, transparent);
  --tf-border-strong: color-mix(in srgb, var(--tf-text) 26%, transparent);
  --tf-card-shadow: 0 4px 18px color-mix(in srgb, black 12%, transparent);
}

@supports (color: rgb(from red r g b / 1)) {
  ${SKIN_SELECTOR} .dsh-tf-root[data-tf-theme="auto"] {
    --tf-surface: rgb(from var(--dsw-specific-bubble, var(--dsw-alias-bg-layer-1, Canvas)) r g b / var(--dsh-skin-bubble-alpha, 0.72));
    --tf-surface-2: rgb(from var(--dsw-alias-bg-layer-2, Canvas) r g b / clamp(0.74, var(--dsh-skin-bubble-alpha, 0.8), 0.9));
    --tf-track-bg: rgb(from var(--dsw-alias-bg-layer-1, Canvas) r g b / clamp(0.58, var(--dsh-skin-bubble-alpha, 0.68), 0.84));
  }
}

/* ===== Preset Theme: Aurora (Emerald Dark) ===== */
.dsh-tf-root[data-tf-theme="aurora"] {
  --tf-bg: radial-gradient(120% 55% at 50% 0%, rgba(52, 211, 153, 0.14) 0%, #0b1017 58%);
  --tf-surface: rgba(18, 26, 38, 0.86);
  --tf-surface-2: rgba(25, 36, 52, 0.92);
  --tf-surface-inset: rgba(9, 13, 20, 0.75);
  --tf-track-bg: linear-gradient(180deg, rgba(7, 11, 17, 0.92), rgba(11, 18, 28, 0.96));
  --tf-border: rgba(148, 163, 184, 0.16);
  --tf-border-strong: rgba(148, 163, 184, 0.28);
  --tf-text: #e2edf8;
  --tf-text-dim: #9ab0c8;
  --tf-muted: #687f99;
  --tf-accent: #10b981;
  --tf-accent-strong: #6ee7b7;
  --tf-accent-dim: rgba(16, 185, 129, 0.16);
  --tf-accent-dim-strong: rgba(16, 185, 129, 0.30);
  --tf-accent-glow: rgba(52, 211, 153, 0.38);
  --tf-accent-fg: #032016;
  --tf-track-grid: rgba(255, 255, 255, 0.035);
  --tf-card-shadow: 0 4px 16px rgba(0, 0, 0, 0.26);
  --tf-blur: 10px;
}

/* ===== Preset Theme: Daylight (Clean Soft Light) ===== */
.dsh-tf-root[data-tf-theme="daylight"] {
  --tf-bg: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  --tf-surface: rgba(255, 255, 255, 0.92);
  --tf-surface-2: #f8fafc;
  --tf-surface-inset: #eef2f6;
  --tf-track-bg: linear-gradient(180deg, #ffffff 0%, #f4f7fb 100%);
  --tf-border: rgba(15, 23, 42, 0.09);
  --tf-border-strong: rgba(15, 23, 42, 0.17);
  --tf-text: #0f172a;
  --tf-text-dim: #475569;
  --tf-muted: #64748b;
  --tf-accent: #059669;
  --tf-accent-strong: #047857;
  --tf-accent-dim: rgba(5, 150, 105, 0.11);
  --tf-accent-dim-strong: rgba(5, 150, 105, 0.22);
  --tf-accent-glow: rgba(16, 185, 129, 0.28);
  --tf-accent-fg: #ffffff;
  --tf-track-grid: rgba(15, 23, 42, 0.045);
  --tf-card-shadow: 0 2px 10px rgba(15, 23, 42, 0.05);
  --tf-blur: 8px;
}

/* ===== Preset Theme: Midnight (Neon Arcade) ===== */
.dsh-tf-root[data-tf-theme="midnight"] {
  --tf-bg: radial-gradient(110% 50% at 50% 0%, rgba(129, 140, 248, 0.2) 0%, #0b0d19 60%);
  --tf-surface: rgba(20, 22, 42, 0.86);
  --tf-surface-2: rgba(29, 32, 58, 0.92);
  --tf-surface-inset: rgba(11, 13, 25, 0.78);
  --tf-track-bg: linear-gradient(180deg, rgba(10, 11, 24, 0.94), rgba(17, 19, 38, 0.96));
  --tf-border: rgba(165, 180, 252, 0.18);
  --tf-border-strong: rgba(165, 180, 252, 0.32);
  --tf-text: #eef2ff;
  --tf-text-dim: #a5b4fc;
  --tf-muted: #7683b8;
  --tf-accent: #818cf8;
  --tf-accent-strong: #38bdf8;
  --tf-accent-dim: rgba(129, 140, 248, 0.17);
  --tf-accent-dim-strong: rgba(56, 189, 248, 0.28);
  --tf-accent-glow: rgba(129, 140, 248, 0.42);
  --tf-accent-fg: #080b1c;
  --tf-track-grid: rgba(165, 180, 252, 0.05);
  --tf-card-shadow: 0 4px 18px rgba(4, 6, 18, 0.35);
  --tf-blur: 10px;
}

/* ===== Geek Stealth Mode Overlay (Preserves Host Surface Light/Dark/Skin!) ===== */
.dsh-tf-root.dsh-tf-stealth {
  --tf-accent: #3b82f6;
  --tf-accent-strong: #60a5fa;
  --tf-accent-dim: rgba(59, 130, 246, 0.14);
  --tf-accent-dim-strong: rgba(59, 130, 246, 0.26);
  --tf-accent-glow: rgba(59, 130, 246, 0.34);
  --tf-accent-fg: #ffffff;
}

.dsh-tf-root *,
.dsh-tf-root *::before,
.dsh-tf-root *::after {
  box-sizing: border-box;
}

/* ===== Header & Prominent 4-Toggle Control Bar ===== */
.dsh-tf-header-wrap {
  border-bottom: 1px solid var(--tf-border);
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  padding: 9px 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
}

.dsh-tf-header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-tf-title {
  font-family: var(--tf-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--tf-text);
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-tf-title-accent {
  color: var(--tf-accent);
}

.dsh-tf-bpm-chip {
  font-family: var(--tf-mono);
  font-size: 10.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--tf-accent-dim);
  border: 1px solid color-mix(in srgb, var(--tf-accent) 35%, transparent);
  color: var(--tf-accent);
  white-space: nowrap;
  flex-shrink: 0;
}

.dsh-tf-quick-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}

.dsh-tf-quick-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 6px 4px;
  border-radius: 9px;
  border: 1px solid var(--tf-border-strong);
  background: var(--tf-surface-2);
  color: var(--tf-text);
  cursor: pointer;
  box-shadow: 0 1px 4px color-mix(in srgb, black 8%, transparent);
  transition: transform 0.14s ease, border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
}

.dsh-tf-quick-btn:hover {
  transform: translateY(-1px);
  border-color: var(--tf-accent);
  background: color-mix(in srgb, var(--tf-accent) 10%, var(--tf-surface-2));
  box-shadow: 0 3px 10px var(--tf-accent-dim);
}

.dsh-tf-quick-btn:active {
  transform: translateY(0);
}

.dsh-tf-quick-btn.on {
  background: var(--tf-accent-dim);
  border-color: var(--tf-accent);
  box-shadow: 0 0 0 1px var(--tf-accent-dim), 0 3px 10px var(--tf-accent-dim);
}

.dsh-tf-quick-main {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 650;
  line-height: 1.2;
  white-space: nowrap;
}

.dsh-tf-quick-ico {
  font-size: 15px;
  line-height: 1;
}

.dsh-tf-quick-btn.on .dsh-tf-quick-main {
  color: var(--tf-accent);
}

.dsh-tf-quick-sub {
  font-family: var(--tf-mono);
  font-size: 10px;
  color: var(--tf-text-dim);
  line-height: 1.15;
  white-space: nowrap;
}

.dsh-tf-quick-btn.on .dsh-tf-quick-sub {
  color: var(--tf-accent);
  font-weight: 600;
}

/* ===== Companion Banner ===== */
.dsh-tf-banner {
  padding: 6px 12px;
  background: var(--tf-accent-dim);
  border-bottom: 1px solid color-mix(in srgb, var(--tf-accent) 30%, transparent);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  font-family: var(--tf-mono);
  font-size: 11px;
  color: var(--tf-text);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-shrink: 0;
}

.dsh-tf-pulse {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--tf-accent);
  margin-right: 6px;
  animation: dshTfPulse 1.2s infinite;
}

/* ===== Body ===== */
.dsh-tf-body {
  flex: 1;
  min-height: 0;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
  scrollbar-width: thin;
}

/* ===== Stats Grid ===== */
.dsh-tf-stat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.dsh-tf-stat-card {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 9px 6px;
  text-align: center;
  box-shadow: var(--tf-card-shadow);
}

.dsh-tf-stat-val {
  font-family: var(--tf-mono);
  font-variant-numeric: tabular-nums;
  font-size: 17px;
  font-weight: 750;
  color: var(--tf-accent);
  line-height: 1.2;
}

.dsh-tf-stat-lbl {
  font-size: 10.5px;
  color: var(--tf-muted);
  margin-top: 2px;
}

/* ===== Section Head ===== */
.dsh-tf-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--tf-mono);
  font-size: 10.5px;
  color: var(--tf-muted);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  margin-bottom: 6px;
}

/* ===== Theme Swatch Picker ===== */
.dsh-tf-theme-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
}

.dsh-tf-theme-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 5px 4px;
  border-radius: 8px;
  border: 1px solid var(--tf-border);
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  color: var(--tf-text-dim);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.16s ease;
}

.dsh-tf-theme-pill:hover {
  border-color: var(--tf-border-strong);
  color: var(--tf-text);
}

.dsh-tf-theme-pill.active {
  background: var(--tf-accent-dim);
  border-color: var(--tf-accent);
  color: var(--tf-text);
  font-weight: 650;
}

.dsh-tf-theme-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 1px solid rgba(127, 127, 127, 0.35);
}

/* ===== Posture Segmented Control ===== */
.dsh-tf-posture-seg {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  background: var(--tf-surface-inset);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 3px;
}

.dsh-tf-posture-seg.compact {
  padding: 2px;
}

.dsh-tf-posture-btn {
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--tf-muted);
  padding: 6px 8px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}

.dsh-tf-posture-seg.compact .dsh-tf-posture-btn {
  padding: 4px 6px;
  font-size: 11px;
}

.dsh-tf-posture-btn:hover {
  color: var(--tf-text);
}

.dsh-tf-posture-btn.active {
  background: var(--tf-surface);
  border-color: var(--tf-accent);
  color: var(--tf-accent);
  box-shadow: 0 1px 6px var(--tf-accent-dim);
}

/* ===== Mode Grid (2x2) ===== */
.dsh-tf-mode-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.dsh-tf-mode-card {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 9px 10px;
  text-align: left;
  color: var(--tf-text);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-shadow: var(--tf-card-shadow);
  transition: transform 0.15s ease, border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
}

.dsh-tf-mode-card:hover {
  transform: translateY(-1px);
  border-color: var(--tf-border-strong);
  background: var(--tf-surface-2);
}

.dsh-tf-mode-card.selected {
  background: color-mix(in srgb, var(--tf-accent) 12%, var(--tf-surface));
  border-color: var(--tf-accent);
  box-shadow: 0 0 0 1px var(--tf-accent-dim), 0 4px 14px var(--tf-accent-dim);
}

.dsh-tf-mode-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 650;
  gap: 4px;
}

.dsh-tf-mode-card.selected .dsh-tf-mode-top {
  color: var(--tf-accent);
}

.dsh-tf-badge {
  font-size: 9px;
  padding: 1px 5px;
  border-radius: 999px;
  background: var(--tf-surface-inset);
  border: 1px solid var(--tf-border);
  color: var(--tf-text-dim);
  white-space: nowrap;
}

.dsh-tf-mode-desc {
  font-size: 10.5px;
  color: var(--tf-text-dim);
  line-height: 1.35;
}

.dsh-tf-mode-meta {
  font-family: var(--tf-mono);
  font-size: 10px;
  color: var(--tf-muted);
  display: flex;
  justify-content: space-between;
  margin-top: 2px;
}

/* ===== Cards & Controls ===== */
.dsh-tf-card {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: var(--tf-card-shadow);
}

.dsh-tf-dur-pills {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.dsh-tf-dur-pill {
  padding: 6px;
  border-radius: 8px;
  border: 1px solid var(--tf-border);
  background: var(--tf-surface-inset);
  color: var(--tf-text-dim);
  font-family: var(--tf-mono);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.dsh-tf-dur-pill:hover {
  border-color: var(--tf-accent);
  color: var(--tf-text);
}

.dsh-tf-dur-pill.selected {
  background: var(--tf-accent-dim);
  border-color: var(--tf-accent);
  color: var(--tf-accent);
  font-weight: 700;
}

.dsh-tf-cta {
  width: 100%;
  padding: 10px 14px;
  border-radius: 9px;
  border: none;
  background: linear-gradient(135deg, var(--tf-accent) 0%, var(--tf-accent-strong) 100%);
  color: var(--tf-accent-fg);
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.2px;
  cursor: pointer;
  box-shadow: 0 4px 14px var(--tf-accent-glow);
  transition: transform 0.12s ease, filter 0.15s ease, box-shadow 0.15s ease;
}

.dsh-tf-cta:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
  box-shadow: 0 6px 18px var(--tf-accent-glow);
}

.dsh-tf-cta:active {
  transform: translateY(0);
}

.dsh-tf-btn {
  padding: 4px 10px;
  border-radius: 7px;
  border: 1px solid var(--tf-border-strong);
  background: var(--tf-surface-2);
  color: var(--tf-text);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.dsh-tf-btn:hover {
  border-color: var(--tf-accent);
  color: var(--tf-accent);
}

.dsh-tf-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--tf-text-dim);
  gap: 8px;
}

.dsh-tf-switch {
  position: relative;
  width: 34px;
  height: 19px;
  background: var(--tf-border-strong);
  border-radius: 999px;
  border: none;
  padding: 0;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.18s ease;
}

.dsh-tf-switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  transition: transform 0.18s ease;
}

.dsh-tf-switch.on {
  background: var(--tf-accent);
}

.dsh-tf-switch.on::after {
  transform: translateX(15px);
}

.dsh-tf-legend {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 11px;
  color: var(--tf-text-dim);
}

.dsh-tf-legend-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-tf-swatch {
  width: 24px;
  height: 9px;
  border-radius: 999px;
  flex-shrink: 0;
}

.dsh-tf-swatch.short {
  background: linear-gradient(90deg, var(--tf-accent), var(--tf-accent-strong));
}

.dsh-tf-swatch.long {
  background: var(--tf-accent-dim-strong);
  border: 1px solid var(--tf-accent);
}

.dsh-tf-swatch.rest {
  background: var(--tf-surface-inset);
  border: 1px dashed var(--tf-border-strong);
}

/* ===== Active Rhythm View ===== */
.dsh-tf-mode-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
}

.dsh-tf-mode-tab {
  padding: 5px 2px;
  border-radius: 7px;
  border: 1px solid var(--tf-border);
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  color: var(--tf-muted);
  font-size: 10.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.dsh-tf-mode-tab:hover {
  color: var(--tf-text);
  border-color: var(--tf-border-strong);
}

.dsh-tf-mode-tab.active {
  background: var(--tf-accent-dim);
  border-color: var(--tf-accent);
  color: var(--tf-accent);
  font-weight: 650;
}

.dsh-tf-metrics {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-shadow: var(--tf-card-shadow);
  flex-shrink: 0;
}

.dsh-tf-metrics-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--tf-mono);
}

.dsh-tf-timer {
  font-size: 20px;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  color: var(--tf-text);
  letter-spacing: 0.5px;
}

.dsh-tf-rank-pill {
  font-size: 11px;
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--tf-accent-dim);
  color: var(--tf-accent);
  border: 1px solid color-mix(in srgb, var(--tf-accent) 45%, transparent);
  font-weight: 650;
}

.dsh-tf-progress {
  height: 6px;
  background: var(--tf-surface-inset);
  border-radius: 999px;
  overflow: hidden;
}

.dsh-tf-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--tf-accent), var(--tf-accent-strong));
  transition: width 0.16s linear;
}

.dsh-tf-sub-metrics {
  display: flex;
  justify-content: space-between;
  font-family: var(--tf-mono);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  color: var(--tf-muted);
}

.dsh-tf-sub-metrics b {
  color: var(--tf-text);
}

/* ===== Falling Track Stage ===== */
.dsh-tf-track {
  flex: 1;
  min-height: 180px;
  background: var(--tf-track-bg);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: 12px;
  position: relative;
  overflow: hidden;
  box-shadow: inset 0 1px 12px color-mix(in srgb, black 10%, transparent);
}

.dsh-tf-track-bg {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, transparent 14%, var(--tf-track-grid) 14%, var(--tf-track-grid) 86%, transparent 86%),
    repeating-linear-gradient(0deg, transparent, transparent 39px, var(--tf-track-grid) 40px);
}

.dsh-tf-track-tag {
  position: absolute;
  top: 8px;
  font-family: var(--tf-mono);
  font-size: 10px;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--tf-surface);
  border: 1px solid var(--tf-border);
  z-index: 6;
}

.dsh-tf-track-tag.left { left: 10px; color: var(--tf-text-dim); }
.dsh-tf-track-tag.right { right: 10px; color: var(--tf-accent); font-weight: 600; }

.dsh-tf-hit-glow {
  position: absolute;
  left: 12%;
  right: 12%;
  height: 32px;
  border-radius: 999px;
  background: radial-gradient(ellipse at center, var(--tf-accent-dim-strong) 0%, transparent 72%);
  opacity: 0;
  transition: opacity 0.08s ease;
  z-index: 2;
}

.dsh-tf-hit-glow.active { opacity: 1; }

.dsh-tf-hit-line {
  position: absolute;
  left: 8%;
  right: 8%;
  height: 3px;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent 0%, var(--tf-accent) 18%, var(--tf-accent-strong) 50%, var(--tf-accent) 82%, transparent 100%);
  box-shadow: 0 0 14px var(--tf-accent-glow);
  z-index: 5;
}

.dsh-tf-hit-label {
  position: absolute;
  right: 10px;
  font-family: var(--tf-mono);
  font-size: 9.5px;
  color: var(--tf-muted);
  z-index: 6;
}

.dsh-tf-note {
  position: absolute;
  left: 18%;
  width: 64%;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--tf-mono);
  font-size: 11px;
  font-weight: 700;
  z-index: 4;
  user-select: none;
  padding: 0 6px;
}

.dsh-tf-note.short {
  background: linear-gradient(135deg, var(--tf-accent) 0%, var(--tf-accent-strong) 100%);
  color: var(--tf-accent-fg);
  box-shadow: 0 2px 12px var(--tf-accent-glow), inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

.dsh-tf-note.long {
  background: linear-gradient(180deg, var(--tf-accent-dim) 0%, var(--tf-accent-dim-strong) 100%);
  border: 1.5px solid var(--tf-accent);
  color: var(--tf-text);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

.dsh-tf-pause-mask {
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, var(--tf-surface) 82%, transparent);
  -webkit-backdrop-filter: blur(5px);
  backdrop-filter: blur(5px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  z-index: 8;
  font-family: var(--tf-mono);
}

/* ===== Action Cue & Stickman Card ===== */
.dsh-tf-cue {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 8px 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: var(--tf-card-shadow);
  flex-shrink: 0;
}

.dsh-tf-cue-visual {
  width: 118px;
  height: 70px;
  background: var(--tf-surface-inset);
  border: 1px solid var(--tf-border);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

.dsh-tf-cue-action {
  font-family: var(--tf-mono);
  font-size: 15.5px;
  font-weight: 750;
  color: var(--tf-muted);
  transition: color 0.12s ease;
}

.dsh-tf-cue-action.active {
  color: var(--tf-accent);
}

.dsh-tf-cue-sub {
  font-size: 11px;
  color: var(--tf-text-dim);
  margin-top: 2px;
  line-height: 1.35;
}

/* ===== Rank Milestones ===== */
.dsh-tf-ranks {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px;
  flex-shrink: 0;
}

.dsh-tf-rank-chip {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: 7px;
  padding: 4px 2px;
  text-align: center;
  font-size: 10px;
  color: var(--tf-muted);
  transition: all 0.16s ease;
}

.dsh-tf-rank-chip.reached {
  color: var(--tf-text-dim);
  border-color: var(--tf-border-strong);
}

.dsh-tf-rank-chip.current {
  background: var(--tf-accent-dim);
  border-color: var(--tf-accent);
  color: var(--tf-accent);
  font-weight: 700;
}

/* ===== Footer ===== */
.dsh-tf-footer {
  padding: 8px 12px;
  border-top: 1px solid var(--tf-border);
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-shrink: 0;
}

.dsh-tf-kbd {
  display: inline-block;
  padding: 1px 5px;
  border: 1px solid var(--tf-border-strong);
  border-radius: 4px;
  background: var(--tf-surface-inset);
  color: var(--tf-text-dim);
  font-family: var(--tf-mono);
  font-size: 10px;
  margin-right: 3px;
}

/* ===== Summary View ===== */
.dsh-tf-summary-hero {
  background: linear-gradient(135deg, var(--tf-accent-dim) 0%, var(--tf-surface) 100%);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-accent);
  border-radius: 12px;
  padding: 16px 14px;
  text-align: center;
  box-shadow: 0 4px 16px var(--tf-accent-dim);
}

.dsh-tf-breakdown {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
  font-family: var(--tf-mono);
  font-size: 11px;
}

.dsh-tf-breakdown-item {
  background: var(--tf-surface-inset);
  border: 1px solid var(--tf-border);
  border-radius: 7px;
  padding: 6px 8px;
  display: flex;
  justify-content: space-between;
  color: var(--tf-text-dim);
}

.dsh-tf-breakdown-item b {
  color: var(--tf-accent);
}

/* ===== Session Header Launcher Button (Native Host Styling) ===== */
.dsh-tf-launcher {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: var(--dsw-radius-sm, 7px);
  border: 1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.22));
  background: var(--dsw-alias-bg-layer-1, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font-size: 12px;
  font-weight: 500;
  font-family: var(--ds-font-family-code, monospace);
  cursor: pointer;
  position: relative;
  transition: all 0.16s ease;
}

.dsh-tf-launcher:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12));
  border-color: var(--dsw-alias-brand-primary, #10b981);
}

.dsh-tf-launcher.stealth:hover {
  border-color: #3b82f6;
}

.dsh-tf-launcher-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary, #10b981);
  animation: dshTfPulse 1.1s infinite;
}

.dsh-tf-launcher.stealth .dsh-tf-launcher-dot {
  background: #3b82f6;
}

.dsh-tf-svg-anim {
  transition: all 0.16s ease;
}

@keyframes dshTfPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.85); }
}
`;

let refCount = 0;

export function mountTokenFitStyles(): () => void {
  if (typeof document === 'undefined') return () => {};
  refCount += 1;
  if (!document.getElementById(STYLE_ELEMENT_ID)) {
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ELEMENT_ID;
    styleEl.textContent = STYLES_CSS;
    document.head.appendChild(styleEl);
  }
  return () => {
    refCount = Math.max(0, refCount - 1);
    if (refCount === 0) {
      document.getElementById(STYLE_ELEMENT_ID)?.remove();
    }
  };
}
