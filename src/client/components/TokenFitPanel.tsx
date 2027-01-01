import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  formatClock,
  getEffectiveBpm,
  getMode,
  getModeShortName,
  getModeUnitLabel,
  getPosture,
  getPostureLabel,
  getPostureVariant,
  getRanks,
  MODE_ORDER,
  MODES,
} from '../../core/exercises.js';
import { t, type UiMessageKey } from '../../core/i18n.js';
import type { ThemeId } from '../../core/types.js';
import type { TokenFitClientStore } from '../store.js';
import { StickmanFigure } from './StickmanFigure.js';

export interface TokenFitPanelProps {
  store: TokenFitClientStore;
}

const DURATION_OPTIONS: Array<{ sec: number; key: UiMessageKey }> = [
  { sec: 60, key: 'dur1m' },
  { sec: 120, key: 'dur2m' },
  { sec: 180, key: 'dur3m' },
];

const THEME_OPTIONS: Array<{ id: ThemeId; key: UiMessageKey; dot: string }> = [
  { id: 'auto', key: 'themeAuto', dot: 'linear-gradient(135deg, #38bdf8, #34d399)' },
  { id: 'aurora', key: 'themeAurora', dot: '#10b981' },
  { id: 'daylight', key: 'themeDaylight', dot: '#f1f5f9' },
  { id: 'midnight', key: 'themeMidnight', dot: '#818cf8' },
];

export const TokenFitPanel: React.FC<TokenFitPanelProps> = ({ store }) => {
  const snap = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [stageHeight, setStageHeight] = useState(220);

  const { prefs, stats, locale } = snap;
  const mode = getMode(prefs.modeId);
  const effectiveBpm = getEffectiveBpm(prefs.modeId, prefs.postureId);
  const posture = getPosture(prefs.postureId);
  const postureLabel = getPostureLabel(prefs.postureId, locale);
  const variant = getPostureVariant(prefs.modeId, prefs.postureId, locale);
  const stealth = prefs.stealth;

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => {
      if (el.clientHeight > 40) setStageHeight(el.clientHeight);
    };
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [snap.view]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (e.key === 'Escape') {
        if (snap.running) store.bossHide();
        return;
      }
      if (isEditable) return;

      const lower = e.key.toLowerCase();
      if (lower === 'p') {
        store.togglePosture();
      } else if (lower === 's') {
        store.toggleStealth();
      } else if (lower === 'm') {
        store.toggleSound();
      } else if (e.code === 'Space' && snap.running) {
        e.preventDefault();
        store.togglePause();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [snap.running, store]);

  const hitY = Math.round(stageHeight * 0.78);
  const pxPerSec = Math.max(26, Math.round(stageHeight * 0.30 * mode.scrollSpeed));

  const visibleNotes =
    snap.view === 'active'
      ? snap.notes.filter((n) => {
          const yBottom = hitY - (n.start - snap.elapsedSec) * pxPerSec;
          const h = Math.max(22, n.dur * pxPerSec);
          const yTop = yBottom - h;
          return yBottom >= -24 && yTop <= stageHeight + 24;
        })
      : [];

  const activeCue = snap.activeNote
    ? snap.activeNote.type === 'short'
      ? variant.cues.short
      : variant.cues.long
    : variant.cues.rest;

  const baseCueTitle = snap.activeNote
    ? stealth
      ? snap.activeNote.stealthLabel || activeCue.stealthTitle
      : snap.activeNote.customCue || activeCue.title
    : stealth
      ? activeCue.stealthTitle
      : activeCue.title;

  const showHoldCountdown = Boolean(snap.activeNote && snap.activeNote.dur >= 2.5);
  const cueTitle = showHoldCountdown
    ? `${baseCueTitle} · ${
        stealth
          ? `${snap.noteRemainSec.toFixed(1)}s`
          : t(locale, 'holdRemain', { sec: snap.noteRemainSec.toFixed(1) })
      }`
    : baseCueTitle;

  const cueSub = stealth ? activeCue.stealthSub : activeCue.sub;

  const ranks = getRanks(prefs.modeId, stealth, locale);
  let currentRankIdx = -1;
  for (let i = 0; i < ranks.length; i++) {
    const tier = ranks[i];
    if (tier && snap.elapsedSec >= tier.sec) currentRankIdx = i;
  }

  const phaseText =
    snap.elapsedSec < 24
      ? stealth
        ? `${effectiveBpm}Hz · ${posture.stealthLabel}`
        : t(locale, 'phaseWarmup', { posture: postureLabel, bpm: effectiveBpm })
      : snap.elapsedSec < 72
        ? stealth
          ? `${effectiveBpm}Hz · STEADY`
          : t(locale, 'phaseSteady', { posture: postureLabel, bpm: effectiveBpm })
        : stealth
          ? `${effectiveBpm}Hz · PEAK`
          : t(locale, 'phasePeak', { posture: postureLabel, bpm: effectiveBpm });

  const legend = stealth ? mode.stealthLegend : variant.legend;
  const currentThemeOpt = THEME_OPTIONS.find((item) => item.id === prefs.themeId) ?? THEME_OPTIONS[0];
  const currentThemeLabel = t(locale, currentThemeOpt ? currentThemeOpt.key : 'themeAuto');

  return (
    <div
      className={`dsh-tf-root${stealth ? ' dsh-tf-stealth' : ''}`}
      data-tf-theme={prefs.themeId}
    >
      {/* Header + Prominent 4-Toggle Control Strip */}
      <div className="dsh-tf-header-wrap">
        <div className="dsh-tf-header-top">
          <div className="dsh-tf-title">
            {stealth ? (
              <span className="dsh-tf-title-accent">
                {mode.stealthTitle} ({posture.stealthLabel})
              </span>
            ) : (
              <>
                <span>{mode.icon}</span>
                <span>{variant.name}</span>
                <span style={{ opacity: 0.45 }}>·</span>
                <span className="dsh-tf-title-accent">{postureLabel}</span>
              </>
            )}
          </div>
          <span className="dsh-tf-bpm-chip">
            {stealth ? `${effectiveBpm}Hz` : `${effectiveBpm} BPM`}
          </span>
        </div>

        <div className="dsh-tf-quick-bar">
          <button
            type="button"
            className={`dsh-tf-quick-btn${prefs.themeId !== 'auto' ? ' on' : ''}`}
            onClick={store.cycleTheme}
            title={t(locale, 'btnThemeTooltip', { label: currentThemeLabel })}
          >
            <span className="dsh-tf-quick-main">
              <span className="dsh-tf-quick-ico">🎨</span>
              <span>{stealth ? 'Theme' : t(locale, 'btnTheme')}</span>
            </span>
            <span className="dsh-tf-quick-sub">{currentThemeLabel}</span>
          </button>

          <button
            type="button"
            className={`dsh-tf-quick-btn${prefs.postureId === 'standing' ? ' on' : ''}`}
            onClick={store.togglePosture}
            title={t(locale, 'btnPostureTooltip')}
          >
            <span className="dsh-tf-quick-main">
              <span className="dsh-tf-quick-ico">
                {stealth ? (prefs.postureId === 'seated' ? 'S0' : 'S1') : posture.icon}
              </span>
              <span>{stealth ? 'Env' : t(locale, 'btnPosture')}</span>
            </span>
            <span className="dsh-tf-quick-sub">
              {stealth
                ? `${posture.stealthLabel.replace('ENV_', '')} (P)`
                : `${postureLabel} (P)`}
            </span>
          </button>

          <button
            type="button"
            className={`dsh-tf-quick-btn${stealth ? ' on' : ''}`}
            onClick={store.toggleStealth}
            title={t(locale, 'btnStealthTooltip')}
          >
            <span className="dsh-tf-quick-main">
              <span className="dsh-tf-quick-ico">{stealth ? '🛡️' : '👁️'}</span>
              <span>{stealth ? 'Mask' : t(locale, 'btnStealth')}</span>
            </span>
            <span className="dsh-tf-quick-sub">
              {stealth ? `${t(locale, 'stateOn')} (S)` : `${t(locale, 'stateOff')} (S)`}
            </span>
          </button>

          <button
            type="button"
            className={`dsh-tf-quick-btn${prefs.soundOn ? ' on' : ''}`}
            onClick={store.toggleSound}
            title={t(locale, 'btnSoundTooltip')}
          >
            <span className="dsh-tf-quick-main">
              <span className="dsh-tf-quick-ico">{prefs.soundOn ? '🔊' : '🔇'}</span>
              <span>{stealth ? 'Beep' : t(locale, 'btnSound')}</span>
            </span>
            <span className="dsh-tf-quick-sub">
              {prefs.soundOn ? `${t(locale, 'stateOn')} (M)` : `${t(locale, 'stateMuted')} (M)`}
            </span>
          </button>
        </div>
      </div>

      {/* Companion Banner */}
      {snap.agentBusy && snap.running && (
        <div className="dsh-tf-banner">
          <span>
            <span className="dsh-tf-pulse" />
            {stealth
              ? 'bg_task active · auto-detach on exit'
              : snap.autoOpenedByAgent
                ? t(locale, 'bannerAgentAuto')
                : t(locale, 'bannerAgentPinned')}
          </span>
          {snap.autoOpenedByAgent && (
            <button type="button" className="dsh-tf-btn" onClick={store.pinSession}>
              {t(locale, 'bannerPin')}
            </button>
          )}
        </div>
      )}

      {/* VIEW 1: READY / LOBBY */}
      {snap.view === 'ready' && (
        <div className="dsh-tf-body">
          <div className="dsh-tf-stat-grid">
            <div className="dsh-tf-stat-card">
              <div className="dsh-tf-stat-val">{stats.totalReps}</div>
              <div className="dsh-tf-stat-lbl">
                {stealth ? 'Total Cycles' : t(locale, 'statTotalReps')}
              </div>
            </div>
            <div className="dsh-tf-stat-card">
              <div className="dsh-tf-stat-val">{Math.floor(stats.totalSec / 60)}m</div>
              <div className="dsh-tf-stat-lbl">
                {stealth ? 'Uptime' : t(locale, 'statTotalMins')}
              </div>
            </div>
            <div className="dsh-tf-stat-card">
              <div className="dsh-tf-stat-val">{stats.streakDays}d</div>
              <div className="dsh-tf-stat-lbl">
                {stealth ? 'Nodes' : t(locale, 'statStreak')}
              </div>
            </div>
          </div>

          <div>
            <div className="dsh-tf-section-head">
              <span>{stealth ? 'Runtime Context' : t(locale, 'postureSectionTitle')}</span>
              <span style={{ color: 'var(--tf-accent)' }}>
                {stealth ? 'hot-toggle (P)' : t(locale, 'postureSectionHint')}
              </span>
            </div>
            <div className="dsh-tf-posture-seg">
              <button
                type="button"
                className={`dsh-tf-posture-btn${prefs.postureId === 'seated' ? ' active' : ''}`}
                onClick={() => store.setPosture('seated')}
              >
                {stealth ? 'ENV_SIT' : `🪑 ${t(locale, 'postureSeatedFull')}`}
              </button>
              <button
                type="button"
                className={`dsh-tf-posture-btn${prefs.postureId === 'standing' ? ' active' : ''}`}
                onClick={() => store.setPosture('standing')}
              >
                {stealth ? 'ENV_STAND' : `🧍 ${t(locale, 'postureStandingFull')}`}
              </button>
            </div>
          </div>

          <div>
            <div className="dsh-tf-section-head">
              <span>{stealth ? 'Select Telemetry Profile' : t(locale, 'modeSectionTitle')}</span>
              <span style={{ color: 'var(--tf-accent)' }}>
                {stealth ? 'hot-swap enabled' : t(locale, 'modeSectionHint')}
              </span>
            </div>
            <div className="dsh-tf-mode-grid">
              {MODE_ORDER.map((id) => {
                const m = MODES[id];
                const v = getPostureVariant(id, prefs.postureId, locale);
                const selected = id === prefs.modeId;
                const count = stats.byMode[id] || 0;
                return (
                  <button
                    key={id}
                    type="button"
                    className={`dsh-tf-mode-card${selected ? ' selected' : ''}`}
                    onClick={() => store.setMode(id)}
                  >
                    <div className="dsh-tf-mode-top">
                      <span>
                        {stealth ? m.stealthTitle.replace('[SysMon] ', '') : `${m.icon} ${v.name}`}
                      </span>
                      <span className="dsh-tf-badge">
                        {stealth ? `cnt:${count}` : v.stealthStars}
                      </span>
                    </div>
                    <div className="dsh-tf-mode-desc">
                      {stealth ? `profile: ${id}_${prefs.postureId}` : v.desc}
                    </div>
                    <div className="dsh-tf-mode-meta">
                      <span>
                        {stealth
                          ? `${getEffectiveBpm(id, prefs.postureId)}Hz`
                          : `${getEffectiveBpm(id, prefs.postureId)} BPM`}
                      </span>
                      <span>{t(locale, 'todayCount', { count })}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="dsh-tf-card">
            <div className="dsh-tf-section-head" style={{ marginBottom: 0 }}>
              <span>
                {stealth
                  ? `Telemetry · ${effectiveBpm}Hz`
                  : t(locale, 'configTitle', { bpm: effectiveBpm })}
              </span>
              <span style={{ color: 'var(--tf-accent)' }}>
                {stealth ? mode.stealthSub : variant.tag}
              </span>
            </div>
            <div className="dsh-tf-dur-pills">
              {DURATION_OPTIONS.map((opt) => (
                <button
                  key={opt.sec}
                  type="button"
                  className={`dsh-tf-dur-pill${prefs.durationSec === opt.sec ? ' selected' : ''}`}
                  onClick={() => store.setDuration(opt.sec)}
                >
                  {t(locale, opt.key)}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="dsh-tf-cta"
              onClick={() => store.start(prefs.durationSec, false)}
            >
              {stealth
                ? `Attach ${mode.stealthTitle} [${posture.stealthLabel}]`
                : t(locale, 'startCta', { posture: postureLabel, name: variant.name })}
            </button>
            <div className="dsh-tf-toggle-row">
              <span>{stealth ? 'bg_task auto-attach' : t(locale, 'autoCompanionLabel')}</span>
              <button
                type="button"
                className={`dsh-tf-switch${prefs.autoCompanion ? ' on' : ''}`}
                aria-pressed={prefs.autoCompanion}
                onClick={store.toggleAutoCompanion}
              />
            </div>
            <div className="dsh-tf-toggle-row">
              <span>{t(locale, 'stealthLabel')}</span>
              <button
                type="button"
                className={`dsh-tf-switch${stealth ? ' on' : ''}`}
                aria-pressed={stealth}
                onClick={store.toggleStealth}
              />
            </div>
            <div>
              <div className="dsh-tf-section-head" style={{ marginBottom: 4 }}>
                <span>{stealth ? 'Surface Theme' : t(locale, 'themeSectionTitle')}</span>
                <span style={{ color: 'var(--tf-accent)' }}>
                  {prefs.themeId === 'auto'
                    ? t(locale, 'themeModeAuto')
                    : t(locale, 'themeModeFixed')}
                </span>
              </div>
              <div className="dsh-tf-theme-row">
                {THEME_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`dsh-tf-theme-pill${prefs.themeId === item.id ? ' active' : ''}`}
                    onClick={() => store.setTheme(item.id)}
                  >
                    <span className="dsh-tf-theme-dot" style={{ background: item.dot }} />
                    <span>{t(locale, item.key)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="dsh-tf-card">
            <div className="dsh-tf-section-head" style={{ marginBottom: 0 }}>
              <span>
                {stealth
                  ? 'Pipeline Signal Legend'
                  : t(locale, 'legendTitle', { posture: postureLabel, name: variant.name })}
              </span>
            </div>
            <div className="dsh-tf-legend">
              <div className="dsh-tf-legend-row">
                <span className="dsh-tf-swatch short" />
                <span>{legend.short}</span>
              </div>
              <div className="dsh-tf-legend-row">
                <span className="dsh-tf-swatch long" />
                <span>{legend.long}</span>
              </div>
              <div className="dsh-tf-legend-row">
                <span className="dsh-tf-swatch rest" />
                <span>{legend.rest}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: ACTIVE RHYTHM */}
      {snap.view === 'active' && (
        <div className="dsh-tf-body">
          <div className="dsh-tf-posture-seg compact">
            <button
              type="button"
              className={`dsh-tf-posture-btn${prefs.postureId === 'seated' ? ' active' : ''}`}
              onClick={() => store.setPosture('seated')}
            >
              {stealth ? 'ENV_SIT' : `🪑 ${t(locale, 'postureSeated')}`}
            </button>
            <button
              type="button"
              className={`dsh-tf-posture-btn${prefs.postureId === 'standing' ? ' active' : ''}`}
              onClick={() => store.setPosture('standing')}
            >
              {stealth ? 'ENV_STAND' : `🧍 ${t(locale, 'postureStanding')}`}
            </button>
          </div>

          <div className="dsh-tf-mode-tabs">
            {MODE_ORDER.map((id) => {
              const m = MODES[id];
              return (
                <button
                  key={id}
                  type="button"
                  className={`dsh-tf-mode-tab${id === prefs.modeId ? ' active' : ''}`}
                  onClick={() => store.setMode(id)}
                >
                  {stealth ? m.stealthIcon : `${m.icon} ${getModeShortName(id, locale)}`}
                </button>
              );
            })}
          </div>

          <div className="dsh-tf-metrics">
            <div className="dsh-tf-metrics-top">
              <span className="dsh-tf-timer">{formatClock(snap.remainSec)}</span>
              <span className="dsh-tf-rank-pill">{snap.rank}</span>
            </div>
            <div className="dsh-tf-progress">
              <div className="dsh-tf-progress-fill" style={{ width: `${snap.progressPct}%` }} />
            </div>
            <div className="dsh-tf-sub-metrics">
              <span>
                {stealth ? 'UPTIME' : t(locale, 'elapsed')} <b>{formatClock(snap.elapsedSec)}</b>
              </span>
              <span>
                {stealth ? 'P-RANK' : t(locale, 'surpass')} <b>{snap.surpassPct}%</b>
              </span>
              <span>
                {stealth ? 'CYCLES' : t(locale, 'thisSession')} <b>{snap.sessionReps}</b>
              </span>
            </div>
          </div>

          <div className="dsh-tf-track" ref={trackRef}>
            <div className="dsh-tf-track-bg" />
            <div className="dsh-tf-track-tag left">{phaseText}</div>
            <div className="dsh-tf-track-tag right">
              {stealth ? `CYC ${snap.sessionReps}` : `REPS ${snap.sessionReps}`}
            </div>
            <div
              className={`dsh-tf-hit-glow${snap.activeNote ? ' active' : ''}`}
              style={{ top: `${hitY - 14}px` }}
            />
            <div className="dsh-tf-hit-line" style={{ top: `${hitY}px` }} />
            <div className="dsh-tf-hit-label" style={{ top: `${hitY - 17}px` }}>
              {stealth ? 'EXEC_LINE' : t(locale, 'hitLine')}
            </div>

            {visibleNotes.map((n) => {
              const yBottom = hitY - (n.start - snap.elapsedSec) * pxPerSec;
              const h = Math.max(22, n.dur * pxPerSec);
              const yTop = yBottom - h;
              return (
                <div
                  key={`${n.start}-${n.type}`}
                  className={`dsh-tf-note ${n.type}`}
                  style={{ top: `${yTop.toFixed(1)}px`, height: `${h.toFixed(1)}px` }}
                >
                  {stealth ? n.stealthLabel : n.label}
                </div>
              );
            })}

            {snap.paused && (
              <div className="dsh-tf-pause-mask">
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--tf-text)' }}>
                  {stealth ? 'FROZEN' : t(locale, 'pausedTitle')}
                </div>
                <div style={{ fontSize: 11, color: 'var(--tf-text-dim)' }}>
                  {t(locale, 'pausedHint')}
                </div>
              </div>
            )}
          </div>

          <div className="dsh-tf-cue">
            <div className="dsh-tf-cue-visual">
              <StickmanFigure
                modeId={prefs.modeId}
                postureId={prefs.postureId}
                activeNote={snap.activeNote}
                stealth={stealth}
                telemetryPoints={snap.telemetryPoints}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className={`dsh-tf-cue-action${snap.activeNote ? ' active' : ''}`}>
                {cueTitle}
              </div>
              <div className="dsh-tf-cue-sub">{cueSub}</div>
            </div>
          </div>

          <div className="dsh-tf-ranks">
            {ranks.map((r, i) => {
              const cls =
                i === currentRankIdx
                  ? 'current'
                  : snap.elapsedSec >= r.sec
                    ? 'reached'
                    : '';
              return (
                <div
                  key={r.short}
                  className={`dsh-tf-rank-chip ${cls}`}
                  title={`${r.name} (${formatClock(r.sec)})`}
                >
                  <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 9.5 }}>{r.pct}%</div>
                  <div>{r.short}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: SUMMARY */}
      {snap.view === 'summary' && snap.summary && (
        <div className="dsh-tf-body">
          <div className="dsh-tf-summary-hero">
            <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 11, color: 'var(--tf-text-dim)' }}>
              {stealth
                ? `SESSION DETACHED (${posture.stealthLabel})`
                : t(locale, 'summaryHeader', {
                    icon: posture.icon,
                    posture: postureLabel,
                    name: variant.name,
                  })}
            </div>
            <div
              style={{
                fontSize: 19,
                fontWeight: 700,
                color: 'var(--tf-accent)',
                margin: '4px 0',
              }}
            >
              {snap.summary.rank}
            </div>
            <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 11.5, color: 'var(--tf-text-dim)' }}>
              {stealth
                ? `uptime ${Math.floor(snap.summary.elapsedSec)}s · cycles ${snap.summary.reps}`
                : t(locale, 'summaryDetail', {
                    sec: Math.floor(snap.summary.elapsedSec),
                    unit: getModeUnitLabel(prefs.modeId, locale),
                    reps: snap.summary.reps,
                  })}
            </div>
          </div>

          {snap.summary.tokensUsed && (
            <div className="dsh-tf-card">
              <div className="dsh-tf-section-head" style={{ marginBottom: 0 }}>
                <span>{t(locale, 'summaryTokenTitle')}</span>
              </div>
              <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 12 }}>
                {t(locale, 'summaryTokenBody', {
                  tokens: snap.summary.tokensUsed,
                  reps: snap.summary.reps,
                  unit: getModeUnitLabel(prefs.modeId, locale),
                })}
              </div>
            </div>
          )}

          <div className="dsh-tf-card">
            <div className="dsh-tf-section-head" style={{ marginBottom: 0 }}>
              <span>{t(locale, 'summaryBreakdownTitle')}</span>
            </div>
            <div className="dsh-tf-breakdown">
              {MODE_ORDER.map((id) => {
                const m = MODES[id];
                return (
                  <div key={id} className="dsh-tf-breakdown-item">
                    <span>
                      {m.icon} {getModeShortName(id, locale)}
                    </span>
                    <b>{t(locale, 'summaryRepsUnit', { count: stats.byMode[id] || 0 })}</b>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="dsh-tf-cta"
            onClick={() => store.start(prefs.durationSec, false)}
          >
            {t(locale, 'restartBtn')}
          </button>
          <button
            type="button"
            className="dsh-tf-btn"
            style={{ width: '100%', padding: '7px 10px' }}
            onClick={() => store.setView('ready')}
          >
            {t(locale, 'backLobbyBtn')}
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="dsh-tf-footer">
        <div style={{ display: 'flex', gap: 6 }}>
          {snap.view === 'active' && (
            <>
              <button type="button" className="dsh-tf-btn" onClick={store.togglePause}>
                {snap.paused
                  ? stealth
                    ? 'Resume'
                    : t(locale, 'resume')
                  : stealth
                    ? 'Freeze'
                    : t(locale, 'pause')}
              </button>
              <button
                type="button"
                className="dsh-tf-btn"
                onClick={() => store.finish({ showSummary: true })}
              >
                {stealth ? 'Detach' : t(locale, 'finish')}
              </button>
              <button
                type="button"
                className="dsh-tf-btn"
                onClick={() => store.finish({ showSummary: false })}
              >
                {stealth ? 'Profiles' : t(locale, 'switchMode')}
              </button>
            </>
          )}
        </div>
        <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 10.5, color: 'var(--tf-muted)' }}>
          <span className="dsh-tf-kbd">P</span>
          {t(locale, 'kbdPosture')}
          <span className="dsh-tf-kbd" style={{ marginLeft: 6 }}>
            Esc
          </span>
          {stealth ? 'Detach' : t(locale, 'kbdBossKey')}
        </div>
      </div>
    </div>
  );
};
