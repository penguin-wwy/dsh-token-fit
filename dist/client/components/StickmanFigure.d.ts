import React from 'react';
import type { ChartNote, ExerciseModeId, PostureId } from '../../core/types.js';
export interface StickmanFigureProps {
    modeId: ExerciseModeId;
    postureId: PostureId;
    activeNote: ChartNote | null;
    stealth: boolean;
    telemetryPoints: number[];
}
export declare const StickmanFigure: React.FC<StickmanFigureProps>;
