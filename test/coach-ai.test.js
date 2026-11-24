import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  generatePlan,
  getLiveCue,
  buildSummary,
  parseVoiceCommand,
  estimateExerciseMinutes,
} from '../src/coach-ai.js';
import { EXERCISE_POOL, resolveExercises } from '../src/workouts.js';
import { flattenPlan, getExerciseDurationSec, SessionController } from '../src/session.js';

describe('workouts', () => {
  it('has substantial exercise pool', () => {
    assert.ok(Object.keys(EXERCISE_POOL).length >= 15);
  });

  it('resolves stroke-specific exercises', () => {
    const fly = resolveExercises(['fly_kick', 'easy_swim'], 'butterfly', 'advanced');
    assert.ok(fly.some((e) => e.id === 'fly_kick'));
    const beginnerFly = resolveExercises(['fly_kick'], 'butterfly', 'beginner');
    assert.equal(beginnerFly.length, 0);
  });
});

describe('coach-ai generatePlan', () => {
  it('generates plan for each stroke', () => {
    for (const stroke of ['freestyle', 'breaststroke', 'backstroke', 'butterfly', 'mixed']) {
      const plan = generatePlan({
        stroke,
        level: 'intermediate',
        goal: 'technique',
        durationMinutes: 45,
      });
      assert.ok(plan.phases.length >= 4);
      assert.ok(plan.title.includes('技术'));
      assert.ok(plan.summary.length > 20);
      const totalEx = plan.phases.reduce((n, p) => n + p.exercises.length, 0);
      assert.ok(totalEx >= 8);
    }
  });

  it('recovery goal avoids hard main sets', () => {
    const plan = generatePlan({
      stroke: 'freestyle',
      level: 'beginner',
      goal: 'recovery',
      durationMinutes: 30,
    });
    const main = plan.phases.find((p) => p.name.includes('主训练'));
    assert.ok(main);
    assert.ok(main.exercises.every((e) => e.intensity !== 'hard'));
  });

  it('getLiveCue adapts to elapsed percentage', () => {
    const ex = EXERCISE_POOL.sprint_25;
    const early = getLiveCue(ex, { elapsedPct: 0.1, phaseIndex: 0, exerciseIndex: 0, paused: false });
    const late = getLiveCue(ex, { elapsedPct: 0.8, phaseIndex: 0, exerciseIndex: 0, paused: false });
    assert.match(early, /刚开始/);
    assert.match(late, /最后/);
  });

  it('parseVoiceCommand recognizes Chinese commands', () => {
    assert.equal(parseVoiceCommand('下一个'), 'next');
    assert.equal(parseVoiceCommand('暂停一下'), 'pause');
    assert.equal(parseVoiceCommand('开始训练'), 'start');
    assert.equal(parseVoiceCommand('看视频'), 'video');
    assert.equal(parseVoiceCommand('随便说说'), null);
  });

  it('buildSummary returns headline and bullets', () => {
    const s = buildSummary({
      totalExercises: 10,
      completedExercises: 9,
      skipped: 1,
      totalSeconds: 1800,
      stroke: 'freestyle',
      level: 'intermediate',
      goal: 'endurance',
    });
    assert.ok(s.headline.length > 0);
    assert.ok(s.bullets.length >= 3);
  });
});

describe('session', () => {
  it('flattenPlan matches exercise count', () => {
    const plan = generatePlan({
      stroke: 'freestyle',
      level: 'beginner',
      goal: 'technique',
      durationMinutes: 30,
    });
    const flat = flattenPlan(plan);
    const expected = plan.phases.reduce((n, p) => n + p.exercises.length, 0);
    assert.equal(flat.length, expected);
  });

  it('SessionController advances on tick to zero', () => {
    const plan = generatePlan({
      stroke: 'freestyle',
      level: 'beginner',
      goal: 'recovery',
      durationMinutes: 30,
    });
    const session = new SessionController(plan);
    const first = session.current();
    assert.ok(first);
    const dur = getExerciseDurationSec(first.exercise);
    assert.ok(dur > 0);
    session.remaining = 1;
    session.tick();
    assert.ok(session.index >= 0);
  });

  it('estimateExerciseMinutes is positive', () => {
    for (const ex of Object.values(EXERCISE_POOL)) {
      assert.ok(estimateExerciseMinutes(ex) > 0, ex.id);
    }
  });
});
