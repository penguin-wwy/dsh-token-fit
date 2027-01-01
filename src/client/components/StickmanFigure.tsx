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
    const pts = telemetryPoints.map((y, idx) => `${4 + idx * 7.8},${y.toFixed(1)}`).join(' ');
    return (
      <svg viewBox="0 0 144 64" width="140" height="60" aria-label="Telemetry sparkline">
        <line x1="4" y1="20" x2="140" y2="20" stroke="var(--tf-border)" strokeDasharray="2,2" />
        <line x1="4" y1="42" x2="140" y2="42" stroke="var(--tf-border)" strokeDasharray="2,2" />
        <polyline
          fill="none"
          stroke="var(--tf-accent)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={pts}
        />
      </svg>
    );
  }

  const isAct = Boolean(activeNote);
  const isLong = activeNote?.type === 'long';
  const isRightSide = activeNote?.stealthLabel === 'VM_DEFRAG_R';

  // ===== RIGHT HALF: FRONT-FACING STICKMAN (x: 158..242, cx = 200) =====
  const renderFrontView = () => {
    const cx = 200;

    if (postureId === 'seated') {
      let headCy = 24;
      let shoulderY = 39;
      let leftArm = `${cx - 16},39 ${cx - 22},55 ${cx - 18},66`;
      let rightArm = `${cx + 16},39 ${cx + 22},55 ${cx + 18},66`;
      let leftLeg = `${cx - 11},68 ${cx - 12},87 ${cx - 12},104 ${cx - 16},104`;
      let rightLeg = `${cx + 11},68 ${cx + 12},87 ${cx + 12},104 ${cx + 16},104`;
      let arrowPath = `M${cx - 4},71 L${cx},64 L${cx + 4},71`;

      if (modeId === 'calf') {
        if (isAct) {
          const lift = isLong ? 7 : 5;
          leftLeg = `${cx - 11},68 ${cx - 12},${85 - lift / 2} ${cx - 12},${100 - lift} ${cx - 15},104`;
          rightLeg = `${cx + 11},68 ${cx + 12},${85 - lift / 2} ${cx + 12},${100 - lift} ${cx + 15},104`;
        }
        arrowPath = `M${cx - 16},92 L${cx - 12},85 L${cx - 8},92 M${cx + 8},92 L${cx + 12},85 L${cx + 16},92`;
      } else if (modeId === 'stretch') {
        if (isLong) {
          if (isRightSide) {
            rightLeg = `${cx + 11},68 ${cx + 14},76 ${cx + 17},84 ${cx + 21},80`;
            arrowPath = `M${cx + 13},82 L${cx + 17},75 L${cx + 21},82`;
          } else {
            leftLeg = `${cx - 11},68 ${cx - 14},76 ${cx - 17},84 ${cx - 21},80`;
            arrowPath = `M${cx - 21},82 L${cx - 17},75 L${cx - 13},82`;
          }
        } else if (isAct) {
          leftLeg = `${cx - 11},68 ${cx - 12},86 ${cx - 12},100 ${cx - 17},96`;
          rightLeg = `${cx + 11},68 ${cx + 12},86 ${cx + 12},100 ${cx + 17},96`;
          arrowPath = `M${cx - 16},96 L${cx - 12},90 L${cx - 8},96 M${cx + 8},96 L${cx + 12},90 L${cx + 16},96`;
        } else {
          arrowPath = `M${cx - 4},88 L${cx},82 L${cx + 4},88`;
        }
      } else if (modeId === 'neck') {
        if (isAct && !isLong) {
          headCy = 26;
          shoulderY = 32;
          leftArm = `${cx - 16},32 ${cx - 23},49 ${cx - 18},62`;
          rightArm = `${cx + 16},32 ${cx + 23},49 ${cx + 18},62`;
          arrowPath = `M${cx - 20},31 L${cx - 16},25 L${cx - 12},31 M${cx + 12},31 L${cx + 16},25 L${cx + 20},31`;
        } else if (isLong) {
          headCy = 21;
          shoulderY = 43;
          leftArm = `${cx - 18},43 ${cx - 25},57 ${cx - 21},67`;
          rightArm = `${cx + 18},43 ${cx + 25},57 ${cx + 21},67`;
          arrowPath = `M${cx - 20},40 L${cx - 16},46 L${cx - 12},40 M${cx + 12},40 L${cx + 16},46 L${cx + 20},40`;
        } else {
          arrowPath = `M${cx - 4},38 L${cx},32 L${cx + 4},38`;
        }
      }

      return (
        <g aria-label="Front seated view">
          {/* Chair back & seat */}
          <rect
            x={cx - 20}
            y="42"
            width="40"
            height="30"
            rx="4"
            fill="none"
            stroke="var(--tf-border)"
            strokeWidth="1.6"
          />
          <line x1={cx - 18} y1="72" x2={cx - 18} y2="106" stroke="var(--tf-border)" strokeWidth="2" />
          <line x1={cx + 18} y1="72" x2={cx + 18} y2="106" stroke="var(--tf-border)" strokeWidth="2" />

          {/* Muscle Highlights */}
          {modeId === 'kegel' && (
            <circle
              className="dsh-tf-svg-anim"
              cx={cx}
              cy="68"
              r={isAct ? 9 : 13}
              fill={isAct ? 'var(--tf-accent-dim-strong)' : 'var(--tf-accent-dim)'}
              stroke="var(--tf-accent)"
              strokeWidth="1.8"
            />
          )}
          {modeId === 'calf' && (
            <>
              <ellipse
                className="dsh-tf-svg-anim"
                cx={cx - 12}
                cy="95"
                rx="7"
                ry="10"
                fill="var(--tf-accent-dim-strong)"
                stroke="var(--tf-accent)"
                strokeWidth="1.4"
                opacity={isAct ? 0.92 : 0.16}
              />
              <ellipse
                className="dsh-tf-svg-anim"
                cx={cx + 12}
                cy="95"
                rx="7"
                ry="10"
                fill="var(--tf-accent-dim-strong)"
                stroke="var(--tf-accent)"
                strokeWidth="1.4"
                opacity={isAct ? 0.92 : 0.16}
              />
            </>
          )}
          {modeId === 'stretch' && (
            <ellipse
              className="dsh-tf-svg-anim"
              cx={isLong ? (isRightSide ? cx + 15 : cx - 15) : cx}
              cy={isLong ? 80 : 96}
              rx={isLong ? 11 : 18}
              ry="10"
              fill="var(--tf-accent-dim-strong)"
              stroke="var(--tf-accent)"
              strokeWidth="1.5"
              opacity={isAct ? 0.92 : 0.16}
            />
          )}
          {modeId === 'neck' && (
            <ellipse
              className="dsh-tf-svg-anim"
              cx={cx}
              cy={shoulderY}
              rx="22"
              ry="9"
              fill="var(--tf-accent-dim-strong)"
              stroke="var(--tf-accent)"
              strokeWidth="1.5"
              opacity={isAct ? 0.92 : 0.16}
            />
          )}

          {/* Front Stickman Body */}
          <circle className="dsh-tf-svg-anim" cx={cx} cy={headCy} r="8" fill="none" stroke="var(--tf-text)" strokeWidth="2.3" />
          <line className="dsh-tf-svg-anim" x1={cx} y1={headCy + 8} x2={cx} y2="68" stroke="var(--tf-text)" strokeWidth="2.5" strokeLinecap="round" />
          <line className="dsh-tf-svg-anim" x1={cx - 16} y1={shoulderY} x2={cx + 16} y2={shoulderY} stroke="var(--tf-text)" strokeWidth="2.4" strokeLinecap="round" />
          <polyline className="dsh-tf-svg-anim" points={leftArm} fill="none" stroke="var(--tf-text)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline className="dsh-tf-svg-anim" points={rightArm} fill="none" stroke="var(--tf-text)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1={cx - 11} y1="68" x2={cx + 11} y2="68" stroke="var(--tf-text)" strokeWidth="2.5" strokeLinecap="round" />
          <polyline className="dsh-tf-svg-anim" points={leftLeg} fill="none" stroke="var(--tf-text)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline className="dsh-tf-svg-anim" points={rightLeg} fill="none" stroke="var(--tf-text)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path className="dsh-tf-svg-anim" d={arrowPath} fill="none" stroke="var(--tf-accent)" strokeWidth="2.1" strokeLinecap="round" opacity={isAct ? 1 : 0.25} />
        </g>
      );
    }

    // Front Standing
    const lift = modeId === 'calf' && isAct ? (isLong ? 7 : 5) : 0;
    let headCy = 18 - lift;
    let shoulderY = 35 - lift;
    const hipY = 62 - lift;
    let leftArm = `${cx - 16},${shoulderY} ${cx - 22},${52 - lift} ${cx - 21},${66 - lift}`;
    let rightArm = `${cx + 16},${shoulderY} ${cx + 22},${52 - lift} ${cx + 21},${66 - lift}`;
    let leftLeg = `${cx - 10},${hipY} ${cx - 11},${83 - lift} ${cx - 11},${104 - lift / 2} ${cx - 15},104`;
    let rightLeg = `${cx + 10},${hipY} ${cx + 11},${83 - lift} ${cx + 11},${104 - lift / 2} ${cx + 15},104`;
    let arrowPath = `M${cx - 4},65 L${cx},58 L${cx + 4},65`;

    if (modeId === 'calf') {
      arrowPath = `M${cx - 15},92 L${cx - 11},85 L${cx - 7},92 M${cx + 7},92 L${cx + 11},85 L${cx + 15},92`;
    } else if (modeId === 'stretch') {
      if (isLong) {
        if (isRightSide) {
          rightLeg = `${cx + 10},62 ${cx + 15},78 ${cx + 19},68`;
          rightArm = `${cx + 16},35 ${cx + 24},52 ${cx + 20},66`;
          arrowPath = `M${cx + 14},79 L${cx + 18},72 L${cx + 22},79`;
        } else {
          leftLeg = `${cx - 10},62 ${cx - 15},78 ${cx - 19},68`;
          leftArm = `${cx - 16},35 ${cx - 24},52 ${cx - 20},66`;
          arrowPath = `M${cx - 22},79 L${cx - 18},72 L${cx - 14},79`;
        }
      } else if (isAct) {
        leftLeg = `${cx - 10},62 ${cx - 16},74 ${cx - 14},89`;
        arrowPath = `M${cx - 19},70 L${cx - 15},63 L${cx - 11},70`;
      } else {
        arrowPath = `M${cx - 4},80 L${cx},73 L${cx + 4},80`;
      }
    } else if (modeId === 'neck') {
      if (isAct && !isLong) {
        headCy = 20;
        shoulderY = 29;
        leftArm = `${cx - 16},29 ${cx - 22},47 ${cx - 21},61`;
        rightArm = `${cx + 16},29 ${cx + 22},47 ${cx + 21},61`;
        arrowPath = `M${cx - 20},28 L${cx - 16},22 L${cx - 12},28 M${cx + 12},28 L${cx + 16},22 L${cx + 20},28`;
      } else if (isLong) {
        // Energetic front W/Y chest opener!
        headCy = 16;
        shoulderY = 37;
        leftArm = `${cx - 16},37 ${cx - 30},43 ${cx - 35},30`;
        rightArm = `${cx + 16},37 ${cx + 30},43 ${cx + 35},30`;
        arrowPath = `M${cx - 26},36 L${cx - 32},39 L${cx - 26},43 M${cx + 26},36 L${cx + 32},39 L${cx + 26},43`;
      } else {
        arrowPath = `M${cx - 4},34 L${cx},28 L${cx + 4},34`;
      }
    }

    return (
      <g aria-label="Front standing view">
        {modeId === 'kegel' && (
          <circle
            className="dsh-tf-svg-anim"
            cx={cx}
            cy={hipY}
            r={isAct ? 9 : 13}
            fill={isAct ? 'var(--tf-accent-dim-strong)' : 'var(--tf-accent-dim)'}
            stroke="var(--tf-accent)"
            strokeWidth="1.8"
          />
        )}
        {modeId === 'calf' && (
          <>
            <ellipse
              className="dsh-tf-svg-anim"
              cx={cx - 11}
              cy="92"
              rx="7"
              ry="11"
              fill="var(--tf-accent-dim-strong)"
              stroke="var(--tf-accent)"
              strokeWidth="1.4"
              opacity={isAct ? 0.92 : 0.16}
            />
            <ellipse
              className="dsh-tf-svg-anim"
              cx={cx + 11}
              cy="92"
              rx="7"
              ry="11"
              fill="var(--tf-accent-dim-strong)"
              stroke="var(--tf-accent)"
              strokeWidth="1.4"
              opacity={isAct ? 0.92 : 0.16}
            />
          </>
        )}
        {modeId === 'stretch' && (
          <ellipse
            className="dsh-tf-svg-anim"
            cx={isLong ? (isRightSide ? cx + 15 : cx - 15) : cx - 13}
            cy="74"
            rx="11"
            ry="13"
            fill="var(--tf-accent-dim-strong)"
            stroke="var(--tf-accent)"
            strokeWidth="1.5"
            opacity={isAct ? 0.92 : 0.16}
          />
        )}
        {modeId === 'neck' && (
          <ellipse
            className="dsh-tf-svg-anim"
            cx={cx}
            cy={shoulderY}
            rx={isLong ? 28 : 21}
            ry="10"
            fill="var(--tf-accent-dim-strong)"
            stroke="var(--tf-accent)"
            strokeWidth="1.5"
            opacity={isAct ? 0.92 : 0.16}
          />
        )}

        <circle className="dsh-tf-svg-anim" cx={cx} cy={headCy} r="7.5" fill="none" stroke="var(--tf-text)" strokeWidth="2.3" />
        <line className="dsh-tf-svg-anim" x1={cx} y1={headCy + 7.5} x2={cx} y2={hipY} stroke="var(--tf-text)" strokeWidth="2.5" strokeLinecap="round" />
        <line className="dsh-tf-svg-anim" x1={cx - 16} y1={shoulderY} x2={cx + 16} y2={shoulderY} stroke="var(--tf-text)" strokeWidth="2.4" strokeLinecap="round" />
        <polyline className="dsh-tf-svg-anim" points={leftArm} fill="none" stroke="var(--tf-text)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <polyline className="dsh-tf-svg-anim" points={rightArm} fill="none" stroke="var(--tf-text)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <line className="dsh-tf-svg-anim" x1={cx - 10} y1={hipY} x2={cx + 10} y2={hipY} stroke="var(--tf-text)" strokeWidth="2.5" strokeLinecap="round" />
        <polyline className="dsh-tf-svg-anim" points={leftLeg} fill="none" stroke="var(--tf-text)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline className="dsh-tf-svg-anim" points={rightLeg} fill="none" stroke="var(--tf-text)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path className="dsh-tf-svg-anim" d={arrowPath} fill="none" stroke="var(--tf-accent)" strokeWidth="2.1" strokeLinecap="round" opacity={isAct ? 1 : 0.25} />
      </g>
    );
  };

  // ===== LEFT HALF: SIDE-PROFILE STICKMAN (x: 8..146) =====
  const renderSideView = () => {
    if (postureId === 'seated') {
      let headCy = 24;
      let arms = '96,46 78,56 62,56';
      let leg = '96,74 72,74 72,104 62,104';
      let arrow = 'M92,76 L96,69 L100,76';

      if (modeId === 'calf') {
        if (isAct) leg = isLong ? '96,74 72,70 70,96 61,104' : '96,74 72,71 71,98 61,104';
        arrow = 'M66,94 L70,87 L74,94';
      } else if (modeId === 'stretch') {
        if (isLong) {
          leg = '96,74 66,74 38,74 35,65';
          arrow = 'M44,66 L37,66 L42,71';
        } else if (isAct) {
          leg = '96,74 72,74 68,101 59,95';
          arrow = 'M58,92 L63,86 L68,92';
        } else {
          arrow = 'M44,66 L37,66 L42,71';
        }
      } else if (modeId === 'neck') {
        if (isAct && !isLong) {
          headCy = 26;
          arms = '96,40 78,50 62,54';
          arrow = 'M92,39 L96,33 L100,39';
        } else if (isLong) {
          headCy = 21;
          arms = '96,50 80,58 62,57';
          arrow = 'M92,49 L96,55 L100,49';
        } else {
          arrow = 'M92,43 L96,37 L100,43';
        }
      }

      return (
        <g aria-label="Side seated view">
          <line x1="14" y1="62" x2="64" y2="62" stroke="var(--tf-border-strong)" strokeWidth="3" strokeLinecap="round" />
          <line x1="26" y1="62" x2="26" y2="106" stroke="var(--tf-border)" strokeWidth="2.4" />
          <polyline points="38,60 56,60 50,46" fill="none" stroke="var(--tf-muted)" strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="118" y1="44" x2="118" y2="106" stroke="var(--tf-border)" strokeWidth="2.4" />
          <line x1="84" y1="78" x2="118" y2="78" stroke="var(--tf-border)" strokeWidth="2.4" />

          {modeId === 'kegel' && (
            <circle
              className="dsh-tf-svg-anim"
              cx="96"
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
              cx="70"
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
              cx="54"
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
              cx="96"
              cy="40"
              rx="16"
              ry="10"
              fill="var(--tf-accent-dim-strong)"
              stroke="var(--tf-accent)"
              strokeWidth="1.6"
              opacity={isAct ? 0.92 : 0.16}
            />
          )}

          <circle className="dsh-tf-svg-anim" cx="96" cy={headCy} r="9" fill="none" stroke="var(--tf-text)" strokeWidth="2.5" />
          <line x1="96" y1="33" x2="96" y2="74" stroke="var(--tf-text)" strokeWidth="2.8" strokeLinecap="round" />
          <polyline className="dsh-tf-svg-anim" points={arms} fill="none" stroke="var(--tf-text)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline className="dsh-tf-svg-anim" points={leg} fill="none" stroke="var(--tf-text)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path className="dsh-tf-svg-anim" d={arrow} fill="none" stroke="var(--tf-accent)" strokeWidth="2.4" strokeLinecap="round" opacity={isAct ? 1 : 0.25} />
        </g>
      );
    }

    // Side Standing
    let headCy = 18;
    let torsoY1 = 26;
    let torsoY2 = 63;
    let armFront = '100,37 82,51 62,51';
    let armBack = '100,37 106,50 104,60';
    let legBack = '100,63 104,84 104,104 97,104';
    let legFront = '100,63 94,84 94,104 85,104';
    let arrow = 'M96,64 L100,57 L104,64';

    if (modeId === 'calf') {
      if (isAct) {
        const lift = isLong ? 7 : 5;
        headCy = 18 - lift;
        torsoY1 = 26 - lift;
        torsoY2 = 63 - lift;
        armFront = `100,${37 - lift} 82,${49 - Math.round(lift / 2)} 62,51`;
        armBack = `100,${37 - lift} 107,${50 - lift} 105,${60 - lift}`;
        legBack = `100,${63 - lift} 104,${82 - lift} 101,${98 - lift / 2} 95,104`;
        legFront = `100,${63 - lift} 94,${82 - lift} 92,${98 - lift / 2} 86,104`;
      }
      arrow = 'M112,92 L116,84 L120,92';
    } else if (modeId === 'stretch') {
      if (isLong) {
        legFront = '100,63 108,83 124,72 129,67';
        armBack = '100,37 114,54 123,69';
        arrow = 'M122,79 L128,72 L132,79';
      } else if (isAct) {
        legFront = '100,63 79,65 79,88 72,88';
        arrow = 'M74,61 L79,55 L84,61';
      } else {
        arrow = 'M122,79 L128,72 L132,79';
      }
    } else if (modeId === 'neck') {
      if (isAct && !isLong) {
        headCy = 20;
        armFront = '100,31 82,46 62,51';
        armBack = '100,31 108,44 106,55';
        arrow = 'M96,32 L100,26 L104,32';
      } else if (isLong) {
        headCy = 16;
        armFront = '100,39 120,48 134,40';
        armBack = '100,39 118,52 130,47';
        arrow = 'M126,36 L134,39 L128,45';
      } else {
        arrow = 'M96,34 L100,28 L104,34';
      }
    }

    return (
      <g aria-label="Side standing view">
        <line x1="14" y1="54" x2="64" y2="54" stroke="var(--tf-border-strong)" strokeWidth="3" strokeLinecap="round" />
        <line x1="26" y1="54" x2="26" y2="106" stroke="var(--tf-border)" strokeWidth="2.8" />
        <line x1="18" y1="105" x2="38" y2="105" stroke="var(--tf-border)" strokeWidth="2.8" strokeLinecap="round" />
        <polyline points="38,52 56,52 50,38" fill="none" stroke="var(--tf-muted)" strokeWidth="2.4" strokeLinejoin="round" />

        {modeId === 'kegel' && (
          <circle
            className="dsh-tf-svg-anim"
            cx="100"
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
            cx="98"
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
            cx="114"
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
            cx="102"
            cy="36"
            rx="18"
            ry="11"
            fill="var(--tf-accent-dim-strong)"
            stroke="var(--tf-accent)"
            strokeWidth="1.6"
            opacity={isAct ? 0.92 : 0.16}
          />
        )}

        <circle className="dsh-tf-svg-anim" cx="100" cy={headCy} r="8" fill="none" stroke="var(--tf-text)" strokeWidth="2.5" />
        <line className="dsh-tf-svg-anim" x1="100" y1={torsoY1} x2="100" y2={torsoY2} stroke="var(--tf-text)" strokeWidth="2.8" strokeLinecap="round" />
        <polyline className="dsh-tf-svg-anim" points={armFront} fill="none" stroke="var(--tf-text)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <polyline className="dsh-tf-svg-anim" points={armBack} fill="none" stroke="var(--tf-text-dim)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
        <polyline className="dsh-tf-svg-anim" points={legBack} fill="none" stroke="var(--tf-text-dim)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <polyline className="dsh-tf-svg-anim" points={legFront} fill="none" stroke="var(--tf-text)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path className="dsh-tf-svg-anim" d={arrow} fill="none" stroke="var(--tf-accent)" strokeWidth="2.4" strokeLinecap="round" opacity={isAct ? 1 : 0.25} />
      </g>
    );
  };

  return (
    <svg viewBox="0 0 246 116" width="144" height="68" aria-label="Dual side and front exercise posture">
      {/* Shared floor line */}
      <line x1="10" y1="106" x2="144" y2="106" stroke="var(--tf-border)" strokeWidth="1.5" />
      <line x1="158" y1="106" x2="238" y2="106" stroke="var(--tf-border)" strokeWidth="1.5" />

      {/* Subtle vertical divider between Side & Front views */}
      <line x1="151" y1="10" x2="151" y2="106" stroke="var(--tf-border)" strokeDasharray="2,3" />

      {renderSideView()}
      {renderFrontView()}
    </svg>
  );
};
