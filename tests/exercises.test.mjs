import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildExerciseChart,
  EN_UI,
  formatClock,
  getCurrentRank,
  getEffectiveBpm,
  getPostureVariant,
  MODE_ORDER,
  MODES,
  parseSlashCommand,
  POSTURES,
  t,
  ZH_UI,
} from '../dist/index.js';

describe('exercises catalog and chart generation', () => {
  it('defines all 4 modes across both seated and standing postures', () => {
    assert.deepEqual(MODE_ORDER, ['kegel', 'calf', 'stretch', 'neck']);
    for (const modeId of MODE_ORDER) {
      const mode = MODES[modeId];
      assert.ok(mode.bpm >= 50 && mode.bpm <= 140);
      assert.ok(mode.scrollSpeed > 0.3 && mode.scrollSpeed <= 1.3);
      assert.equal(mode.ranks.length, 5);
      for (const postureId of Object.keys(POSTURES)) {
        const variant = mode.postureVariant[postureId];
        assert.ok(variant.name.length > 0);
        assert.ok(variant.cues.short.title.length > 0);
        assert.ok(variant.cues.long.title.length > 0);
        assert.ok(variant.cues.rest.title.length > 0);
      }
    }
  });

  it('gives each exercise mode a genuinely distinct rhythm, tempo, and hold profile', () => {
    const kegel = buildExerciseChart('kegel', 'seated', 120);
    const calfSit = buildExerciseChart('calf', 'seated', 120);
    const calfStand = buildExerciseChart('calf', 'standing', 120);
    const stretch = buildExerciseChart('stretch', 'seated', 120);
    const neck = buildExerciseChart('neck', 'seated', 120);

    // Kegel has snappy fast-twitch pulses (0.4s) and deep 5s lifts
    assert.ok(kegel.some((n) => n.type === 'short' && n.dur <= 0.45));
    assert.ok(kegel.some((n) => n.type === 'long' && n.dur >= 5.0));

    // Calf seated is faster than standing bodyweight raises
    assert.ok(getEffectiveBpm('calf', 'seated') > getEffectiveBpm('calf', 'standing'));
    assert.ok(calfSit.length > calfStand.length);

    // Stretch uses calm static 8-10s holds with slow visual scroll
    const stretchLongs = stretch.filter((n) => n.type === 'long');
    assert.ok(stretchLongs.length >= 6);
    assert.ok(stretchLongs.every((n) => n.dur >= 8.0));
    assert.ok(MODES.stretch.scrollSpeed < MODES.kegel.scrollSpeed * 0.5);

    // Neck uses mindful 2.5s inhale shrugs and 6s holds
    assert.ok(neck.some((n) => n.type === 'short' && n.dur >= 2.0));
    assert.ok(neck.some((n) => n.type === 'long' && n.dur >= 6.0));
  });

  it('builds strictly ordered, non-overlapping charts within session bounds', () => {
    for (const modeId of MODE_ORDER) {
      for (const postureId of ['seated', 'standing']) {
        const notes = buildExerciseChart(modeId, postureId, 120);
        assert.ok(notes.length >= 10, `${modeId}/${postureId} should generate enough notes`);
        for (let i = 0; i < notes.length; i++) {
          const note = notes[i];
          assert.ok(note.start >= 1.5, 'notes should respect warmup offset');
          assert.ok(note.dur > 0);
          assert.ok(note.start + note.dur <= 122, 'notes should finish within session');
          assert.ok(note.label.length > 0 && note.stealthLabel.length > 0);
          if (i > 0) {
            const prev = notes[i - 1];
            assert.ok(
              note.start >= prev.start + prev.dur,
              `${modeId}/${postureId} note ${i} overlaps previous note`,
            );
          }
        }
      }
    }
  });

  it('resolves rank ladders for both normal and stealth skins', () => {
    assert.equal(getCurrentRank('kegel', 0, false, 'zh'), '热身学徒');
    assert.equal(getCurrentRank('kegel', 24, false, 'zh'), '摸鱼青铜');
    assert.equal(getCurrentRank('kegel', 112, false, 'zh'), '盆底王者');
    assert.equal(getCurrentRank('calf', 112, false, 'zh'), '小腿泵血王');
    assert.equal(getCurrentRank('kegel', 0, false, 'en'), 'Warmup');
    assert.equal(getCurrentRank('kegel', 112, false, 'en'), 'Pelvic Legend');
    assert.equal(getCurrentRank('calf', 112, false, 'en'), 'Calf Pump King');
    assert.equal(getCurrentRank('kegel', 0, true), 'L0 INIT');
    assert.equal(getCurrentRank('kegel', 112, true), 'L5 COMPACT_MAX');
  });

  it('provides complete zh and en i18n dictionaries and localized mode variants', () => {
    assert.deepEqual(Object.keys(EN_UI).sort(), Object.keys(ZH_UI).sort());
    assert.equal(t('en', 'startCta', { posture: 'Standing', name: 'Standing Calf Raise' }), 'Start Standing · Standing Calf Raise');
    assert.equal(getPostureVariant('calf', 'standing', 'en').name, 'Standing Calf Raise');
    const enNotes = buildExerciseChart('stretch', 'standing', 120, 'en');
    assert.ok(enNotes.some((n) => n.label === 'Left Quad Curl'));
  });

  it('formats clocks and parses slash commands with posture and duration', () => {
    assert.equal(formatClock(0), '00:00');
    assert.equal(formatClock(125.8), '02:05');

    assert.deepEqual(parseSlashCommand('/kegel 1m'), {
      kind: 'start',
      modeId: 'kegel',
      postureId: undefined,
      durationSec: 60,
    });
    assert.deepEqual(parseSlashCommand('/calf stand 3m'), {
      kind: 'start',
      modeId: 'calf',
      postureId: 'standing',
      durationSec: 180,
    });
    assert.deepEqual(parseSlashCommand('/stretch 站 2m'), {
      kind: 'start',
      modeId: 'stretch',
      postureId: 'standing',
      durationSec: 120,
    });
    assert.deepEqual(parseSlashCommand('/stand'), { kind: 'posture', postureId: 'standing' });
    assert.deepEqual(parseSlashCommand('/sit'), { kind: 'posture', postureId: 'seated' });
    assert.equal(parseSlashCommand('refactor auth module'), null);
  });
});
