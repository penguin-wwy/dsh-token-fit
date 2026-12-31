import React, { useSyncExternalStore } from 'react';
import { getMode, getPostureVariant } from '../../core/exercises.js';
import { t } from '../../core/i18n.js';
import type { TokenFitClientStore } from '../store.js';

export interface HeaderLauncherProps {
  store: TokenFitClientStore;
  onOpen: () => void;
}

export const HeaderLauncher: React.FC<HeaderLauncherProps> = ({ store, onOpen }) => {
  const snap = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const mode = getMode(snap.prefs.modeId);
  const variant = getPostureVariant(snap.prefs.modeId, snap.prefs.postureId, snap.locale);
  const stealth = snap.prefs.stealth;

  return (
    <button
      type="button"
      className={`dsh-tf-launcher${stealth ? ' stealth' : ''}`}
      onClick={onOpen}
      title={
        stealth
          ? t(snap.locale, 'launcherTitleStealth', { title: mode.stealthTitle })
          : t(snap.locale, 'launcherTitle', { name: variant.name })
      }
    >
      {snap.running && <span className="dsh-tf-launcher-dot" />}
      <span>{stealth ? mode.stealthIcon : mode.icon}</span>
      <span>{stealth ? 'SysMon' : 'TokenFit'}</span>
      {snap.stats.totalReps > 0 && (
        <span style={{ opacity: 0.75, fontSize: 10.5 }}>({snap.stats.totalReps})</span>
      )}
    </button>
  );
};
