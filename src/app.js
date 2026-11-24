import { generatePlan, getLiveCue, buildSummary, STROKES, LEVELS, GOALS } from './coach-ai.js';
import { SessionController, formatTime, ringOffset } from './session.js';
import { createVoiceControl, speak, speechSupported, stopSpeaking } from './voice.js';
import { deviceLabel, isWatchMode, setupMediaSession } from './smart-devices.js';
import { createWearableInput } from './wearable-input.js';
import { resolveVideoForExercise, listVideosForStroke } from './videos.js';
import {
  initVideoPlayer,
  openVideoModal,
  closeVideoModal,
  renderVideoLibrary,
  renderVideoThumbHtml,
} from './video-player.js';

/** @typedef {import('./workouts.js').Stroke} Stroke */
/** @typedef {import('./workouts.js').Level} Level */
/** @typedef {import('./workouts.js').Goal} Goal */

const state = {
  stroke: /** @type {Stroke} */ ('freestyle'),
  level: /** @type {Level} */ ('beginner'),
  goal: /** @type {Goal} */ ('technique'),
  duration: 45,
  plan: null,
  session: /** @type {SessionController|null} */ (null),
  voice: null,
  wearable: null,
  voiceOn: false,
};

const $ = (id) => document.getElementById(id);

function showScreen(name) {
  document.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
  $(`${name}-screen`)?.classList.add('active');
}

function renderSetup() {
  const strokeGrid = $('stroke-grid');
  const levelGrid = $('level-grid');
  const goalGrid = $('goal-grid');
  const durationGrid = $('duration-grid');

  strokeGrid.innerHTML = Object.entries(STROKES).map(([key, v]) =>
    `<button type="button" class="pick-btn ${state.stroke === key ? 'selected' : ''}" data-stroke="${key}">
      <span class="emoji">${v.emoji}</span>${v.cn}
    </button>`,
  ).join('');

  levelGrid.innerHTML = Object.entries(LEVELS).map(([key, v]) =>
    `<button type="button" class="pick-btn ${state.level === key ? 'selected' : ''}" data-level="${key}">
      <strong>${v.cn}</strong><small>${v.desc}</small>
    </button>`,
  ).join('');

  goalGrid.innerHTML = Object.entries(GOALS).map(([key, v]) =>
    `<button type="button" class="pick-btn ${state.goal === key ? 'selected' : ''}" data-goal="${key}">
      <strong>${v.cn}</strong><small>${v.desc}</small>
    </button>`,
  ).join('');

  durationGrid.innerHTML = [30, 45, 60].map((m) =>
    `<button type="button" class="pick-btn ${state.duration === m ? 'selected' : ''}" data-duration="${m}">
      ${m} 分钟
    </button>`,
  ).join('');

  strokeGrid.querySelectorAll('[data-stroke]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.stroke = /** @type {Stroke} */ (btn.dataset.stroke);
      renderSetup();
      updatePlanPreview();
      renderVideoLibrarySection();
    });
  });
  levelGrid.querySelectorAll('[data-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.level = /** @type {Level} */ (btn.dataset.level);
      renderSetup();
      updatePlanPreview();
    });
  });
  goalGrid.querySelectorAll('[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.goal = /** @type {Goal} */ (btn.dataset.goal);
      renderSetup();
      updatePlanPreview();
    });
  });
  durationGrid.querySelectorAll('[data-duration]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.duration = Number(btn.dataset.duration);
      renderSetup();
      updatePlanPreview();
    });
  });

  updatePlanPreview();
  renderVideoLibrarySection();
}

function renderVideoLibrarySection() {
  const videos = listVideosForStroke(state.stroke);
  renderVideoLibrary(videos, (video) => openVideoModal(video));
}

function updatePlanPreview() {
  state.plan = generatePlan({
    stroke: state.stroke,
    level: state.level,
    goal: state.goal,
    durationMinutes: state.duration,
  });
  $('plan-title').textContent = state.plan.title;
  $('plan-summary').textContent = state.plan.summary;
  $('plan-meta').textContent = `约 ${state.plan.estimatedMinutes} 分钟 · ${state.plan.phases.length} 阶段 · ${
    state.plan.phases.reduce((n, p) => n + p.exercises.length, 0)
  } 组`;
}

function renderPhaseDots(session) {
  const cur = session.current();
  if (!cur) return;
  const dots = $('phase-dots');
  dots.innerHTML = state.plan.phases.map((phase, i) => {
    let cls = 'phase-dot';
    if (i < cur.phaseIndex) cls += ' done';
    else if (i === cur.phaseIndex) cls += ' active';
    return `<span class="${cls}" title="${phase.name}"></span>`;
  }).join('');
  $('phase-label').textContent = cur.phaseName;
  $('phase-title').textContent = state.plan.title;
}

function renderExercise(session) {
  const cur = session.current();
  if (!cur) return;

  const { exercise } = cur;
  renderPhaseDots(session);

  const counter = session.index + 1;
  const total = session.flat.length;
  $('ex-counter').textContent = `第 ${counter} / ${total} 组`;

  $('ex-cn').textContent = exercise.cn;
  $('ex-en').textContent = exercise.en;

  const meta = [];
  if (exercise.distance) meta.push(`<span class="highlight">${exercise.distance}${exercise.unit}</span>`);
  else if (exercise.duration) meta.push(`<span class="highlight">${exercise.duration}${exercise.unit}</span>`);
  else if (exercise.reps) meta.push(`<span class="highlight">${exercise.reps}</span>`);
  meta.push(`<span>${intensityLabel(exercise.intensity)}</span>`);
  $('ex-meta').innerHTML = meta.join('');

  $('ex-breathe').textContent = exercise.breathe ? `🫁 ${exercise.breathe}` : '';
  $('ex-cues').textContent = exercise.cues.join(' · ');

  const cue = getLiveCue(exercise, {
    elapsedPct: session.elapsedPct(),
    phaseIndex: cur.phaseIndex,
    exerciseIndex: cur.exerciseIndex,
    paused: session.paused,
  });
  $('ai-cue').textContent = `🤖 ${cue}`;

  const video = resolveVideoForExercise(exercise.id, state.stroke);
  const videoWrap = $('ex-video-wrap');
  const btnWatch = $('btn-watch-video');
  const showVideo = video && exercise.intensity !== 'rest';
  if (showVideo && videoWrap) {
    videoWrap.style.display = '';
    videoWrap.innerHTML = renderVideoThumbHtml(video);
    videoWrap.querySelector('.video-thumb')?.addEventListener('click', () => {
      openCurrentExerciseVideo();
    });
    if (btnWatch) btnWatch.style.display = '';
  } else {
    if (videoWrap) {
      videoWrap.style.display = 'none';
      videoWrap.innerHTML = '';
    }
    if (btnWatch) btnWatch.style.display = 'none';
  }

  $('time-display').textContent = formatTime(session.remaining);
  $('unit-display').textContent = exercise.distance ? '剩余' : exercise.reps ? '计时' : '剩余';
  $('progress-ring').style.strokeDashoffset = String(ringOffset(session.remaining, session.total));
  $('timer-paused').classList.toggle('show', session.paused);
  $('btn-pause').textContent = session.paused ? '▶' : '⏸';
}

function intensityLabel(intensity) {
  return ({ easy: '轻松', moderate: '中等', hard: '高强度', rest: '休息' })[intensity] ?? intensity;
}

function onSessionEvent(ev) {
  const { session, type } = ev;
  if (type === 'sessionComplete') {
    finishSession(session);
    return;
  }
  if (type === 'tick' || type === 'next' || type === 'prev' || type === 'skip' || type === 'pause' || type === 'resume' || type === 'start') {
    renderExercise(session);
    if (type === 'next' || type === 'start') {
      const cur = session.current();
      if (cur) speak(`${cur.exercise.cn}。${cur.exercise.aiTip}`, { rate: 0.9 });
    }
  }
}

function startSession() {
  if (!state.plan) updatePlanPreview();
  state.session = new SessionController(state.plan);
  state.session.subscribe(onSessionEvent);
  showScreen('workout');
  renderExercise(state.session);
  state.session.start();
  speak('训练开始。加油！', { rate: 0.95 });
}

function finishSession(session) {
  stopSpeaking();
  const summary = buildSummary(session.stats({
    stroke: state.stroke,
    level: state.level,
    goal: state.goal,
  }));
  $('complete-headline').textContent = summary.headline;
  $('complete-bullets').innerHTML = summary.bullets.map((b) => `<li>${b}</li>`).join('');
  const mins = Math.round(session.elapsedTotal / 60);
  $('complete-stats').innerHTML = `
    <div class="stat"><div class="val">${session.completed}</div><div class="lbl">完成组</div></div>
    <div class="stat"><div class="val">${mins}</div><div class="lbl">分钟</div></div>
    <div class="stat"><div class="val">${session.skipped}</div><div class="lbl">跳过</div></div>`;
  showScreen('complete');
  speak(summary.headline, { rate: 0.95 });
}

function restart() {
  state.session?.stopTick();
  showScreen('setup');
  updatePlanPreview();
}

function openCurrentExerciseVideo() {
  const cur = state.session?.current();
  if (!cur || cur.exercise.intensity === 'rest') return;
  const video = resolveVideoForExercise(cur.exercise.id, state.stroke);
  if (!video) return;
  if (state.session && !state.session.paused) state.session.togglePause();
  openVideoModal(video);
}

function handleVoice(cmd) {
  const s = state.session;
  if (!s) {
    if (cmd === 'start') startSession();
    return;
  }
  if (cmd === 'next') s.next();
  else if (cmd === 'prev') s.prev();
  else if (cmd === 'pause') { if (!s.paused) s.togglePause(); }
  else if (cmd === 'resume') { if (s.paused) s.togglePause(); }
  else if (cmd === 'skip') s.skip();
  else if (cmd === 'video') openCurrentExerciseVideo();
}

function toggleVoice() {
  if (!speechSupported()) {
    $('voice-status').textContent = '不支持语音';
    $('voice-status').className = 'badge denied';
    return;
  }
  if (!state.voice) {
    state.voice = createVoiceControl((cmd, raw) => {
      $('voice-cmd-hint').textContent = `🗣 「${raw}」`;
      handleVoice(cmd);
    });
  }
  state.voiceOn = !state.voiceOn;
  if (state.voiceOn) {
    state.voice.start().then((ok) => {
      $('voice-status').className = ok ? 'badge listening' : 'badge denied';
      $('voice-status').innerHTML = ok
        ? '<span class="pulse-dot"></span> 语音'
        : '麦克风不可用';
      $('btn-mic').classList.toggle('active', ok);
    });
  } else {
    state.voice.stop();
    $('voice-status').className = 'badge';
    $('voice-status').textContent = '';
    $('btn-mic').classList.remove('active');
  }
}

function setupWearable() {
  state.wearable = createWearableInput({
    onRingShake: () => state.session?.next(),
    onRingTiltUp: () => state.session?.prev(),
    onRingTiltDown: () => state.session?.skip(),
    onCaneTap: () => state.session?.togglePause(),
    onCaneSwing: () => state.session?.skip(),
  });

  const ringEl = $('ring-status');
  const caneEl = $('cane-status');
  $('wearable-enable')?.addEventListener('click', async () => {
    const ok = await state.wearable.requestPermission();
    if (ok) {
      state.wearable.start();
      ringEl.className = 'badge active';
      ringEl.textContent = '💍 戒指';
      caneEl.className = 'badge active';
      caneEl.textContent = '🦯 手杖';
    }
  });
}

function bindControls() {
  $('btn-start')?.addEventListener('click', startSession);
  $('btn-restart')?.addEventListener('click', restart);
  $('btn-pause')?.addEventListener('click', () => state.session?.togglePause());
  $('btn-next')?.addEventListener('click', () => state.session?.next());
  $('btn-prev')?.addEventListener('click', () => state.session?.prev());
  $('btn-skip')?.addEventListener('click', () => state.session?.skip());
  $('btn-mic')?.addEventListener('click', toggleVoice);
  $('btn-watch-video')?.addEventListener('click', openCurrentExerciseVideo);

  setupMediaSession(
    () => state.session?.prev(),
    () => state.session?.next(),
    () => state.session?.togglePause(),
  );
}

function applyDeviceClasses() {
  document.body.classList.toggle('watch-mode', isWatchMode());
  $('device-badge').textContent = deviceLabel();
}

export function init() {
  initVideoPlayer({
    onOpen: () => {
      if (state.session && !state.session.paused) state.session.togglePause();
    },
    onClose: () => {},
  });
  renderSetup();
  bindControls();
  setupWearable();
  applyDeviceClasses();
  window.addEventListener('resize', applyDeviceClasses);

  if (speechSupported()) {
    $('voice-start-hint').style.display = 'block';
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// expose for inline onclick fallbacks
window.toggleVoice = toggleVoice;
window.startSession = startSession;
window.restart = restart;
window.togglePause = () => state.session?.togglePause();
window.nextExercise = () => state.session?.next();
window.prevExercise = () => state.session?.prev();
window.skipExercise = () => state.session?.skip();
window.openExerciseVideo = openCurrentExerciseVideo;
window.closeVideoModal = closeVideoModal;
