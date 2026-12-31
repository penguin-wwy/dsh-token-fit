import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  createEmptyStats,
  recordDuration,
  recordRep,
  rolloverStatsIfNeeded,
  TokenFitEngine,
} from '../dist/index.js';

describe('TokenFitEngine', () => {
  it('progresses time, detects note hits once, and counts reps accurately', () => {
    const engine = new TokenFitEngine();
    engine.start({ modeId: 'kegel', postureId: 'seated', durationSec: 60 });

    let hits = 0;
    let completed = false;
    for (let i = 0; i < 650; i++) {
      const res = engine.tick(0.1, false);
      if (res.newlyHitNote) hits++;
      if (res.completed) {
        completed = true;
        break;
      }
    }

    assert.equal(completed, true);
    assert.equal(hits, engine.notes.length);
    assert.equal(engine.sessionReps, engine.notes.length);
  });

  it('freezes elapsed time when paused and resumes cleanly', () => {
    const engine = new TokenFitEngine();
    engine.start({ modeId: 'calf', postureId: 'standing', durationSec: 120 });
    engine.tick(0.2);
    const beforePause = engine.elapsedSec;

    assert.equal(engine.togglePause(), true);
    engine.tick(0.2);
    engine.tick(0.2);
    assert.equal(engine.elapsedSec, beforePause);

    assert.equal(engine.togglePause(), false);
    engine.tick(0.2);
    assert.ok(engine.elapsedSec > beforePause);
  });

  it('hot-switches posture mid-session without resetting elapsed timer', () => {
    const engine = new TokenFitEngine();
    engine.start({ modeId: 'stretch', postureId: 'seated', durationSec: 120 });
    for (let i = 0; i < 20; i++) engine.tick(0.1);
    const elapsedBefore = engine.elapsedSec;

    engine.setPosture('standing');
    assert.equal(engine.elapsedSec, elapsedBefore);
    const upcomingLong = engine.notes.find(
      (n) => n.type === 'long' && n.start + n.dur >= engine.elapsedSec,
    );
    assert.ok(upcomingLong);
    assert.match(upcomingLong.label, /后勾拉伸/);
  });

  it('rolls over daily stats and preserves consecutive streak', () => {
    const day1 = new Date('2026-12-30T10:00:00');
    let stats = createEmptyStats('2026-12-30', 3);
    stats = recordRep(stats, 'kegel', 'standing', day1);
    stats = recordDuration(stats, 48, day1);

    const nextDay = rolloverStatsIfNeeded(stats, new Date('2026-12-31T10:00:00'));
    assert.equal(nextDay.date, '2026-12-31');
    assert.equal(nextDay.totalReps, 0);
    assert.equal(nextDay.streakDays, 4);

    const skippedDay = rolloverStatsIfNeeded(stats, new Date('2027-01-03T10:00:00'));
    assert.equal(skippedDay.streakDays, 1);
  });
});
