import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildExerciseChart,
  EN_UI,
  formatClock,
  getCurrentRank,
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
      assert.ok(mode.bpm >= 80 && mode.bpm <= 140);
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
