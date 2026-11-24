/** @typedef {import('./workouts.js').SwimExercise} SwimExercise */
/** @typedef {import('./coach-ai.js').WorkoutPlan} WorkoutPlan */

/**
 * @typedef {object} FlatExercise
 * @property {SwimExercise} exercise
 * @property {number} phaseIndex
 * @property {number} exerciseIndex
 * @property {string} phaseName
 */

/**
 * @param {WorkoutPlan} plan
 * @returns {FlatExercise[]}
 */
export function flattenPlan(plan) {
  /** @type {FlatExercise[]} */
  const flat = [];
  plan.phases.forEach((phase, phaseIndex) => {
    phase.exercises.forEach((exercise, exerciseIndex) => {
      flat.push({ exercise, phaseIndex, exerciseIndex, phaseName: phase.name });
    });
  });
  return flat;
}

/**
 * @param {SwimExercise} exercise
 * @returns {number} total seconds for timer
 */
export function getExerciseDurationSec(exercise) {
  if (exercise.duration) return exercise.duration;
  if (exercise.distance) {
    const paceSecPer100 =
      exercise.intensity === 'hard' ? 120 :
      exercise.intensity === 'moderate' ? 150 :
      exercise.intensity === 'rest' ? exercise.duration ?? 30 :
      180;
    return Math.round((exercise.distance / 100) * paceSecPer100);
  }
  if (exercise.reps) return 60;
  return 45;
}

/**
 * @param {number} totalSec
 * @returns {string}
 */
export function formatTime(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

/**
 * @param {number} remaining
 * @param {number} total
 * @returns {number} stroke-dashoffset for ring (circumference 565.486)
 */
export function ringOffset(remaining, total) {
  const C = 565.486;
  if (total <= 0) return 0;
  const pct = remaining / total;
  return C * (1 - pct);
}

export class SessionController {
  /** @param {WorkoutPlan} plan */
  constructor(plan) {
    this.plan = plan;
    this.flat = flattenPlan(plan);
    this.index = 0;
    this.remaining = 0;
    this.total = 0;
    this.paused = false;
    this.completed = 0;
    this.skipped = 0;
    this.elapsedTotal = 0;
    this.tickTimer = null;
    /** @type {((ev: object) => void)|null} */
    this.onChange = null;
    this._loadCurrent();
  }

  _loadCurrent() {
    const cur = this.current();
    if (!cur) {
      this.remaining = 0;
      this.total = 0;
      return;
    }
    this.total = getExerciseDurationSec(cur.exercise);
    this.remaining = this.total;
  }

  /** @returns {FlatExercise|null} */
  current() {
    return this.flat[this.index] ?? null;
  }

  /** @returns {boolean} */
  isDone() {
    return this.index >= this.flat.length;
  }

  /** @param {(ev: object) => void} fn */
  subscribe(fn) {
    this.onChange = fn;
  }

  _emit(type, extra = {}) {
    this.onChange?.({ type, session: this, ...extra });
  }

  start() {
    this.stopTick();
    this.paused = false;
    this._emit('start');
    this.tickTimer = setInterval(() => this.tick(), 1000);
  }

  stopTick() {
    if (this.tickTimer) {
      clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
  }

  tick() {
    if (this.paused || this.isDone()) return;
    this.remaining = Math.max(0, this.remaining - 1);
    this.elapsedTotal += 1;
    this._emit('tick');

    if (this.remaining <= 0) {
      this.completed += 1;
      this._emit('exerciseComplete');
      if (this.index < this.flat.length - 1) {
        this.index += 1;
        this._loadCurrent();
        this._emit('next');
      } else {
        this.stopTick();
        this._emit('sessionComplete');
      }
    }
  }

  togglePause() {
    if (this.isDone()) return;
    this.paused = !this.paused;
    this._emit(this.paused ? 'pause' : 'resume');
  }

  next() {
    if (this.isDone()) return;
    this.completed += 1;
    if (this.index < this.flat.length - 1) {
      this.index += 1;
      this._loadCurrent();
      this._emit('next');
    } else {
      this.stopTick();
      this._emit('sessionComplete');
    }
  }

  prev() {
    if (this.index <= 0) return;
    this.index -= 1;
    this._loadCurrent();
    this._emit('prev');
  }

  skip() {
    if (this.isDone()) return;
    this.skipped += 1;
    if (this.index < this.flat.length - 1) {
      this.index += 1;
      this._loadCurrent();
      this._emit('skip');
    } else {
      this.stopTick();
      this._emit('sessionComplete');
    }
  }

  /** @returns {import('./coach-ai.js').SessionStats} */
  stats(options) {
    return {
      totalExercises: this.flat.length,
      completedExercises: this.completed,
      skipped: this.skipped,
      totalSeconds: this.elapsedTotal,
      ...options,
    };
  }

  elapsedPct() {
    if (this.total <= 0) return 0;
    return 1 - this.remaining / this.total;
  }
}
