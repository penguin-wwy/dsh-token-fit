import React from 'react';
import type { TokenFitClientStore } from '../store.js';
export interface HeaderLauncherProps {
    store: TokenFitClientStore;
    onOpen: () => void;
}
export declare const HeaderLauncher: React.FC<HeaderLauncherProps>;
