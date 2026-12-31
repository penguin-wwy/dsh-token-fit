import React from 'react';
import type { ChartNote, ExerciseModeId, PostureId } from '../../core/types.js';

export interface StickmanFigureProps {
  modeId: ExerciseModeId;
  postureId: PostureId;
  activeNote: ChartNote | null;
  stealth: boolean;
  telemetryPoints: number[];
}

export const StickmanFigure: React.FC<StickmanFigureProps> = ({
  modeId,
  postureId,
  activeNote,
  stealth,
  telemetryPoints,
}) => {
  if (stealth) {
    const pts = telemetryPoints.map((y, idx) => `${4 + idx * 6},${y.toFixed(1)}`).join(' ');
    return (
      <svg viewBox="0 0 110 64" width="108" height="60" aria-label="Telemetry sparkline">
        <line x1="4" y1="20" x2="106" y2="20" stroke="var(--tf-border)" strokeDasharray="2,2" />
        <line x1="4" y1="42" x2="106" y2="42" stroke="var(--tf-border)" strokeDasharray="2,2" />
        <polyline fill="none" stroke="var(--tf-accent)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" points={pts} />
      </svg>
    );
  }

  const isAct = Boolean(activeNote);
  const isLong = activeNote?.type === 'long';

  if (postureId === 'seated') {
    let headCy = 24;
    let arms = '98,46 80,56 64,56';
    let leg = '98,74 74,74 74,104 64,104';
    let arrow = 'M94,76 L98,69 L102,76';

    if (modeId === 'calf') {
      if (isAct) leg = isLong ? '98,74 74,70 72,96 63,104' : '98,74 74,71 73,98 63,104';
      arrow = 'M68,94 L72,87 L76,94';
    } else if (modeId === 'stretch') {
      if (isLong) {
        leg = '98,74 68,74 40,74 37,65';
        arrow = 'M46,66 L39,66 L44,71';
      } else if (isAct) {
        leg = '98,74 74,74 70,101 61,95';
        arrow = 'M60,92 L65,86 L70,92';
      } else {
        arrow = 'M46,66 L39,66 L44,71';
      }
    } else if (modeId === 'neck') {
      if (isAct && !isLong) {
        headCy = 26;
        arms = '98,40 80,50 64,54';
        arrow = 'M94,39 L98,33 L102,39';
      } else if (isLong) {
        headCy = 21;
        arms = '98,50 82,58 64,57';
        arrow = 'M94,49 L98,55 L102,49';
      } else {
        arrow = 'M94,43 L98,37 L102,43';
      }
    }

    return (
      <svg viewBox="0 0 180 116" width="112" height="66" aria-label="Seated exercise posture">
        <line x1="12" y1="106" x2="168" y2="106" stroke="var(--tf-border)" strokeWidth="1.5" />
        <line x1="16" y1="62" x2="66" y2="62" stroke="var(--tf-border-strong)" strokeWidth="3" strokeLinecap="round" />
        <line x1="28" y1="62" x2="28" y2="106" stroke="var(--tf-border)" strokeWidth="2.4" />
        <polyline points="40,60 58,60 52,46" fill="none" stroke="var(--tf-muted)" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="120" y1="44" x2="120" y2="106" stroke="var(--tf-border)" strokeWidth="2.4" />
        <line x1="86" y1="78" x2="120" y2="78" stroke="var(--tf-border)" strokeWidth="2.4" />

        {modeId === 'kegel' && (
          <circle
            className="dsh-tf-svg-anim"
            cx="98"
            cy="74"
            r={isAct ? 11 : 15}
            fill={isAct ? 'var(--tf-accent-dim-strong)' : 'var(--tf-accent-dim)'}
            stroke="var(--tf-accent)"
            strokeWidth="2"
          />
        )}
        {modeId === 'calf' && (
          <ellipse
            className="dsh-tf-svg-anim"
            cx="72"
            cy="94"
            rx="13"
            ry="11"
            fill="var(--tf-accent-dim-strong)"
            stroke="var(--tf-accent)"
            strokeWidth="1.6"
            opacity={isAct ? 0.92 : 0.16}
          />
        )}
        {modeId === 'stretch' && (
          <ellipse
            className="dsh-tf-svg-anim"
            cx="56"
            cy="74"
            rx="22"
            ry="10"
            fill="var(--tf-accent-dim-strong)"
            stroke="var(--tf-accent)"
            strokeWidth="1.6"
            opacity={isAct ? 0.92 : 0.16}
          />
        )}
        {modeId === 'neck' && (
          <ellipse
            className="dsh-tf-svg-anim"
            cx="98"
            cy="40"
            rx="16"
            ry="10"
            fill="var(--tf-accent-dim-strong)"
            stroke="var(--tf-accent)"
            strokeWidth="1.6"
            opacity={isAct ? 0.92 : 0.16}
          />
        )}

        <circle className="dsh-tf-svg-anim" cx="98" cy={headCy} r="9" fill="none" stroke="var(--tf-text)" strokeWidth="2.5" />
        <line x1="98" y1="33" x2="98" y2="74" stroke="var(--tf-text)" strokeWidth="2.8" strokeLinecap="round" />
        <polyline className="dsh-tf-svg-anim" points={arms} fill="none" stroke="var(--tf-text)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline className="dsh-tf-svg-anim" points={leg} fill="none" stroke="var(--tf-text)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path className="dsh-tf-svg-anim" d={arrow} fill="none" stroke="var(--tf-accent)" strokeWidth="2.4" strokeLinecap="round" opacity={isAct ? 1 : 0.25} />
      </svg>
    );
  }

  // Standing desk pose
  let headCy = 18;
  let torsoY1 = 26;
  let torsoY2 = 63;
  let armFront = '104,37 86,51 66,51';
  let armBack = '104,37 110,50 108,60';
  let legBack = '104,63 108,84 108,104 101,104';
  let legFront = '104,63 98,84 98,104 89,104';
  let arrow = 'M100,64 L104,57 L108,64';

  if (modeId === 'calf') {
    if (isAct) {
      const lift = isLong ? 7 : 5;
      headCy = 18 - lift;
      torsoY1 = 26 - lift;
      torsoY2 = 63 - lift;
      armFront = `104,${37 - lift} 86,${49 - Math.round(lift / 2)} 66,51`;
      armBack = `104,${37 - lift} 111,${50 - lift} 109,${60 - lift}`;
      legBack = `104,${63 - lift} 108,${82 - lift} 105,${98 - lift / 2} 99,104`;
      legFront = `104,${63 - lift} 98,${82 - lift} 96,${98 - lift / 2} 90,104`;
    }
    arrow = 'M116,92 L120,84 L124,92';
  } else if (modeId === 'stretch') {
    if (isLong) {
      legFront = '104,63 112,83 128,72 133,67';
      armBack = '104,37 118,54 127,69';
      arrow = 'M126,79 L132,72 L136,79';
    } else if (isAct) {
      legFront = '104,63 83,65 83,88 76,88';
      arrow = 'M78,61 L83,55 L88,61';
    } else {
      arrow = 'M126,79 L132,72 L136,79';
    }
  } else if (modeId === 'neck') {
    if (isAct && !isLong) {
      headCy = 20;
      armFront = '104,31 86,46 66,51';
      armBack = '104,31 112,44 110,55';
      arrow = 'M100,32 L104,26 L108,32';
    } else if (isLong) {
      headCy = 16;
      armFront = '104,39 124,48 138,40';
      armBack = '104,39 122,52 134,47';
      arrow = 'M130,36 L138,39 L132,45';
    } else {
      arrow = 'M100,34 L104,28 L108,34';
    }
  }

  return (
    <svg viewBox="0 0 180 116" width="112" height="66" aria-label="Standing exercise posture">
      <line x1="12" y1="106" x2="168" y2="106" stroke="var(--tf-border)" strokeWidth="1.5" />
      <line x1="16" y1="54" x2="68" y2="54" stroke="var(--tf-border-strong)" strokeWidth="3" strokeLinecap="round" />
      <line x1="28" y1="54" x2="28" y2="106" stroke="var(--tf-border)" strokeWidth="2.8" />
      <line x1="20" y1="105" x2="40" y2="105" stroke="var(--tf-border)" strokeWidth="2.8" strokeLinecap="round" />
      <polyline points="40,52 58,52 52,38" fill="none" stroke="var(--tf-muted)" strokeWidth="2.4" strokeLinejoin="round" />

      {modeId === 'kegel' && (
        <circle
          className="dsh-tf-svg-anim"
          cx="104"
          cy="62"
          r={isAct ? 10 : 14}
          fill={isAct ? 'var(--tf-accent-dim-strong)' : 'var(--tf-accent-dim)'}
          stroke="var(--tf-accent)"
          strokeWidth="2"
        />
      )}
      {modeId === 'calf' && (
        <ellipse
          className="dsh-tf-svg-anim"
          cx="102"
          cy="92"
          rx="16"
          ry="11"
          fill="var(--tf-accent-dim-strong)"
          stroke="var(--tf-accent)"
          strokeWidth="1.6"
          opacity={isAct ? 0.92 : 0.16}
        />
      )}
      {modeId === 'stretch' && (
        <ellipse
          className="dsh-tf-svg-anim"
          cx="118"
          cy="76"
          rx="20"
          ry="12"
          fill="var(--tf-accent-dim-strong)"
          stroke="var(--tf-accent)"
          strokeWidth="1.6"
          opacity={isAct ? 0.92 : 0.16}
        />
      )}
      {modeId === 'neck' && (
        <ellipse
          className="dsh-tf-svg-anim"
          cx="106"
          cy="36"
          rx="18"
          ry="11"
          fill="var(--tf-accent-dim-strong)"
          stroke="var(--tf-accent)"
          strokeWidth="1.6"
          opacity={isAct ? 0.92 : 0.16}
        />
      )}

      <circle className="dsh-tf-svg-anim" cx="104" cy={headCy} r="8" fill="none" stroke="var(--tf-text)" strokeWidth="2.5" />
      <line className="dsh-tf-svg-anim" x1="104" y1={torsoY1} x2="104" y2={torsoY2} stroke="var(--tf-text)" strokeWidth="2.8" strokeLinecap="round" />
      <polyline className="dsh-tf-svg-anim" points={armFront} fill="none" stroke="var(--tf-text)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <polyline className="dsh-tf-svg-anim" points={armBack} fill="none" stroke="var(--tf-text-dim)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
      <polyline className="dsh-tf-svg-anim" points={legBack} fill="none" stroke="var(--tf-text-dim)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <polyline className="dsh-tf-svg-anim" points={legFront} fill="none" stroke="var(--tf-text)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path className="dsh-tf-svg-anim" d={arrow} fill="none" stroke="var(--tf-accent)" strokeWidth="2.4" strokeLinecap="round" opacity={isAct ? 1 : 0.25} />
    </svg>
  );
};
