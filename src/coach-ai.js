import {
  EXERCISE_POOL,
  PHASE_TEMPLATES,
  STROKES,
  LEVELS,
  GOALS,
  exerciseMatches,
  getExercise,
} from './workouts.js';

/** @typedef {import('./workouts.js').Stroke} Stroke */
/** @typedef {import('./workouts.js').Level} Level */
/** @typedef {import('./workouts.js').Goal} Goal */
/** @typedef {import('./workouts.js').SwimExercise} SwimExercise */

/**
 * @typedef {object} PlanOptions
 * @property {Stroke} stroke
 * @property {Level} level
 * @property {Goal} goal
 * @property {number} durationMinutes 30 | 45 | 60
 */

/**
 * @typedef {object} WorkoutPhase
 * @property {string} name
 * @property {SwimExercise[]} exercises
 */

/**
 * @typedef {object} WorkoutPlan
 * @property {string} title
 * @property {string} summary
 * @property {WorkoutPhase[]} phases
 * @property {number} estimatedMinutes
 */

const STROKE_SPECIFIC = {
  freestyle: ['kickboard_kick', 'catch_up', 'fingertip_drag', 'single_arm'],
  breaststroke: ['breast_kick'],
  backstroke: ['back_kick'],
  butterfly: ['fly_kick'],
  mixed: ['kickboard_kick', 'breast_kick', 'back_kick'],
};

const GOAL_BIAS = {
  technique: ['catch_up', 'fingertip_drag', 'single_arm', 'sculling', 'streamline', 'scapular_push'],
  endurance: ['interval_50', 'pull_buoy', 'easy_swim', 'cool_down'],
  sprint: ['sprint_25', 'build_100', 'rest_60', 'rest_30'],
  recovery: ['easy_swim', 'sculling', 'cool_down', 'arm_circles'],
};

const ENCOURAGEMENTS = [
  '水感很好，保持这个节奏！',
  '注意呼吸，别憋气。',
  '肩膀放松，力量来自核心。',
  '转身是免费的速度，流线型做好。',
  '后半程更要专注技术，不是蛮力。',
  '你已经比上一组更稳了。',
  '划水再长一点，别急着加快频率。',
];

const LEVEL_TIPS = {
  beginner: '入门阶段：慢即是快，先把每个动作做对。',
  intermediate: '进阶阶段：在稳定技术的前提下加距离和配速。',
  advanced: '高级阶段：每组都有目标，休息也是训练的一部分。',
};

/**
 * @param {string[]} pool
 * @param {Stroke} stroke
 * @param {Level} level
 * @returns {SwimExercise[]}
 */
function filterPool(pool, stroke, level) {
  return pool
    .map((id) => getExercise(id))
    .filter((ex) => ex && exerciseMatches(ex, stroke, level));
}

/**
 * @param {SwimExercise[]} list
 * @param {number} count
 * @param {string[]} prefer
 * @returns {SwimExercise[]}
 */
function pickFrom(list, count, prefer = []) {
  const picked = [];
  const used = new Set();
  const preferSet = new Set(prefer);

  for (const ex of list) {
    if (picked.length >= count) break;
    if (preferSet.has(ex.id) && !used.has(ex.id)) {
      picked.push(ex);
      used.add(ex.id);
    }
  }
  for (const ex of list) {
    if (picked.length >= count) break;
    if (!used.has(ex.id)) {
      picked.push(ex);
      used.add(ex.id);
    }
  }
  return picked;
}

/**
 * @param {SwimExercise} ex
 * @returns {number}
 */
export function estimateExerciseMinutes(ex) {
  if (ex.duration) return ex.duration / 60;
  if (ex.distance) {
    const paceMinPer100 = ex.intensity === 'hard' ? 2 : ex.intensity === 'moderate' ? 2.5 : 3;
    return (ex.distance / 100) * paceMinPer100;
  }
  if (ex.reps) return 1;
  return 1;
}

/**
 * @param {PlanOptions} options
 * @returns {WorkoutPlan}
 */
export function generatePlan(options) {
  const { stroke, level, goal, durationMinutes } = options;
  const strokeLabel = STROKES[stroke].cn;
  const levelLabel = LEVELS[level].cn;
  const goalLabel = GOALS[goal].cn;

  const phaseCounts = durationMinutes <= 30
    ? { warmup: 3, technique: 2, main: 3, cooldown: 1 }
    : durationMinutes <= 45
      ? { warmup: 4, technique: 3, main: 5, cooldown: 2 }
      : { warmup: 4, technique: 4, main: 7, cooldown: 2 };

  const prefer = [
    ...(STROKE_SPECIFIC[stroke] ?? []),
    ...(GOAL_BIAS[goal] ?? []),
  ];

  /** @type {WorkoutPhase[]} */
  const phases = [];

  for (const [key, meta] of Object.entries(PHASE_TEMPLATES)) {
    const count = phaseCounts[key] ?? 2;
    const pool = filterPool(meta.template, stroke, level);
    let exercises = pickFrom(pool, count, prefer);

    if (key === 'main' && goal === 'sprint') {
      exercises = interleaveRest(exercises, level);
    }
    if (key === 'main' && goal === 'recovery') {
      exercises = exercises.filter((ex) => ex.intensity !== 'hard');
    }
    if (key === 'technique' && stroke !== 'mixed') {
      const strokeDrills = filterPool(STROKE_SPECIFIC[stroke] ?? [], stroke, level);
      exercises = pickFrom([...strokeDrills, ...exercises], count, prefer);
    }

    phases.push({ name: meta.name, exercises });
  }

  const estimatedMinutes = Math.round(
    phases.flatMap((p) => p.exercises).reduce((sum, ex) => sum + estimateExerciseMinutes(ex), 0),
  );

  return {
    title: `${strokeLabel} · ${goalLabel} · ${levelLabel}`,
    summary: buildPlanSummary(options, estimatedMinutes),
    phases,
    estimatedMinutes,
  };
}

/**
 * @param {SwimExercise[]} exercises
 * @param {Level} level
 * @returns {SwimExercise[]}
 */
function interleaveRest(exercises, level) {
  const restId = level === 'advanced' ? 'rest_30' : 'rest_60';
  const rest = getExercise(restId);
  if (!rest) return exercises;
  const out = [];
  for (const ex of exercises) {
    out.push(ex);
    if (ex.intensity === 'hard') out.push({ ...rest });
  }
  return out;
}

/**
 * @param {PlanOptions} options
 * @param {number} estimatedMinutes
 * @returns {string}
 */
function buildPlanSummary(options, estimatedMinutes) {
  const { stroke, level, goal } = options;
  const parts = [
    `今日${STROKES[stroke].cn}${GOALS[goal].cn}课，`,
    `${LEVELS[level].desc}。`,
    `预计 ${estimatedMinutes} 分钟，`,
    LEVEL_TIPS[level],
  ];
  if (goal === 'technique') parts.push(' 多组分解练习，慢游找水感。');
  if (goal === 'sprint') parts.push(' 主组含冲刺与充分休息。');
  if (goal === 'recovery') parts.push(' 低强度为主，别追求配速。');
  return parts.join('');
}

/**
 * @param {SwimExercise} exercise
 * @param {{ elapsedPct: number, phaseIndex: number, exerciseIndex: number, paused: boolean }} ctx
 * @returns {string}
 */
export function getLiveCue(exercise, ctx) {
  if (ctx.paused) return '暂停中。调整呼吸，准备好了继续。';
  if (exercise.intensity === 'rest') return exercise.aiTip;

  const base = exercise.aiTip;
  if (ctx.elapsedPct > 0.75 && exercise.intensity === 'hard') {
    return `${base} 最后四分之一，坚持住！`;
  }
  if (ctx.elapsedPct < 0.15) {
    return `${base} 刚开始：先找节奏，别急着加速。`;
  }
  if (ctx.elapsedPct > 0.5 && ctx.elapsedPct <= 0.75) {
    return `${base} 中段保持技术，这是训练的核心。`;
  }
  return base;
}

/**
 * @param {number} seed
 * @returns {string}
 */
export function randomEncouragement(seed = Date.now()) {
  return ENCOURAGEMENTS[seed % ENCOURAGEMENTS.length];
}

/**
 * @typedef {object} SessionStats
 * @property {number} totalExercises
 * @property {number} completedExercises
 * @property {number} skipped
 * @property {number} totalSeconds
 * @property {Stroke} stroke
 * @property {Level} level
 * @property {Goal} goal
 */

/**
 * @param {SessionStats} stats
 * @returns {{ headline: string, bullets: string[] }}
 */
export function buildSummary(stats) {
  const completion = stats.totalExercises
    ? Math.round((stats.completedExercises / stats.totalExercises) * 100)
    : 0;
  const mins = Math.round(stats.totalSeconds / 60);

  /** @type {string[]} */
  const bullets = [];
  bullets.push(`完成 ${stats.completedExercises}/${stats.totalExercises} 组（${completion}%）`);
  bullets.push(`总时长约 ${mins} 分钟`);

  if (stats.skipped > 0) {
    bullets.push(`跳过 ${stats.skipped} 组——下次可以试着完整完成主训练`);
  }

  if (stats.goal === 'technique') {
    bullets.push('技术日：回顾今天最顺的一趟，记住那个水感');
  } else if (stats.goal === 'sprint') {
    bullets.push('冲刺日：组间休息够了吗？质量比数量重要');
  } else if (stats.goal === 'endurance') {
    bullets.push('耐力日：配速是否稳定？稳定比快更有价值');
  } else {
    bullets.push('恢复日：游完应该感觉轻松，不是力竭');
  }

  bullets.push(randomEncouragement(stats.completedExercises + stats.totalSeconds));

  let headline = '训练完成！';
  if (completion >= 95) headline = '完美训练！';
  else if (completion >= 80) headline = '很棒的一练！';
  else if (completion >= 60) headline = '不错的开始！';

  return { headline, bullets };
}

/**
 * @param {string} transcript
 * @returns {'next'|'prev'|'pause'|'resume'|'skip'|'start'|null}
 */
export function parseVoiceCommand(transcript) {
  const t = transcript.replace(/\s/g, '').toLowerCase();
  if (/下一个|下一组|继续下一|next/.test(t)) return 'next';
  if (/上一个|上一组|prev/.test(t)) return 'prev';
  if (/暂停|停一下|pause/.test(t)) return 'pause';
  if (/继续|恢复|resume/.test(t)) return 'resume';
  if (/跳过|skip/.test(t)) return 'skip';
  if (/开始|出发|start|开始训练/.test(t)) return 'start';
  if (/看视频|教学视频|播放视频|video/.test(t)) return 'video';
  return null;
}

export { EXERCISE_POOL, STROKES, LEVELS, GOALS };
