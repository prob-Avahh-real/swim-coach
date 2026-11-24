/** @typedef {'freestyle'|'breaststroke'|'backstroke'|'butterfly'|'mixed'} Stroke */
/** @typedef {'beginner'|'intermediate'|'advanced'} Level */
/** @typedef {'technique'|'endurance'|'sprint'|'recovery'} Goal */

/**
 * @typedef {object} SwimExercise
 * @property {string} id
 * @property {string} cn
 * @property {string} en
 * @property {number} [duration] seconds
 * @property {number} [distance] meters
 * @property {string} unit '秒' | '米' | '次'
 * @property {string} [reps]
 * @property {'easy'|'moderate'|'hard'|'rest'} intensity
 * @property {string[]} cues
 * @property {string} breathe
 * @property {string} aiTip
 * @property {Stroke[]} [strokes]
 * @property {Level[]} [levels]
 */

/** @type {Record<string, SwimExercise>} */
export const EXERCISE_POOL = {
  deck_jog: {
    id: 'deck_jog',
    cn: '池边慢跑',
    en: 'Deck Jog',
    duration: 60,
    unit: '秒',
    intensity: 'easy',
    cues: ['放松肩膀', '自然摆臂', '激活全身'],
    breathe: '鼻吸口呼',
    aiTip: '陆上热身让心率平稳上升，为入水做准备。',
  },
  arm_circles: {
    id: 'arm_circles',
    cn: '肩部绕圈',
    en: 'Arm Circles',
    reps: '正反各15次',
    unit: '次',
    intensity: 'easy',
    cues: ['手臂伸直画圈', '从小到大', '感受肩袖激活'],
    breathe: '自然呼吸',
    aiTip: '游泳肩伤多来自肩袖未激活，这组很关键。',
  },
  scapular_push: {
    id: 'scapular_push',
    cn: '肩胛骨推送',
    en: 'Scapular Push-ups',
    reps: '12次',
    unit: '次',
    intensity: 'easy',
    cues: ['保持手臂伸直', '只动肩胛骨', '感受背部收紧'],
    breathe: '呼气推送',
    aiTip: '自由泳高肘划水的基础是肩胛稳定。',
  },
  easy_swim: {
    id: 'easy_swim',
    cn: '轻松游',
    en: 'Easy Swim',
    distance: 100,
    unit: '米',
    intensity: 'easy',
    cues: ['长划水', '放松打腿', '找水感'],
    breathe: '双侧呼吸',
    aiTip: '别急着加速，先让身体适应水温与浮力。',
    strokes: ['freestyle', 'backstroke', 'breaststroke', 'butterfly', 'mixed'],
  },
  kickboard_kick: {
    id: 'kickboard_kick',
    cn: '浮板打腿',
    en: 'Kickboard Kick',
    distance: 50,
    unit: '米',
    intensity: 'moderate',
    cues: ['核心收紧', '髋部发力', '脚面绷直'],
    breathe: '脸侧换气或抬头呼吸',
    aiTip: '打腿来自髋部，不是膝盖；节奏比力度更重要。',
    strokes: ['freestyle', 'mixed'],
  },
  breast_kick: {
    id: 'breast_kick',
    cn: '蛙泳蹬腿',
    en: 'Breaststroke Kick',
    distance: 50,
    unit: '米',
    intensity: 'moderate',
    cues: ['收腿→翻脚→蹬夹→漂', '膝盖不超过肩宽'],
    breathe: '每蹬一次抬头呼吸',
    aiTip: '蛙泳效率在「漂」——蹬完要有明显滑行。',
    strokes: ['breaststroke', 'mixed'],
  },
  back_kick: {
    id: 'back_kick',
    cn: '仰泳打腿',
    en: 'Backstroke Kick',
    distance: 50,
    unit: '米',
    intensity: 'moderate',
    cues: ['水面下打腿', '髋部稳定', '头枕水面'],
    breathe: '自然呼吸',
    aiTip: '仰泳打腿幅度小、频率高，避免弯膝过大。',
    strokes: ['backstroke', 'mixed'],
  },
  fly_kick: {
    id: 'fly_kick',
    cn: '蝶泳打腿',
    en: 'Butterfly Kick',
    distance: 25,
    unit: '米',
    intensity: 'hard',
    cues: ['海豚式波动', '从核心传到脚', '两次打腿一次划'],
    breathe: '出水吸气',
    aiTip: '蝶泳腿像甩鞭子——力量从躯干发出，不是单纯踢水。',
    strokes: ['butterfly', 'mixed'],
    levels: ['intermediate', 'advanced'],
  },
  catch_up: {
    id: 'catch_up',
    cn: '前手等待',
    en: 'Catch-up Drill',
    distance: 50,
    unit: '米',
    intensity: 'moderate',
    cues: ['一手前伸等待', '另一手划完再换', '体会完整划水'],
    breathe: '每三划换气',
    aiTip: '前手等待练的是「前伸延伸感」，减少交叉划水。',
    strokes: ['freestyle', 'mixed'],
  },
  fingertip_drag: {
    id: 'fingertip_drag',
    cn: '指尖拖水',
    en: 'Fingertip Drag',
    distance: 50,
    unit: '米',
    intensity: 'moderate',
    cues: ['恢复时指尖轻触水面', '高肘入水', '放松肩'],
    breathe: '每三划换气',
    aiTip: '高肘恢复能减轻肩峰撞击，是技术型选手必练。',
    strokes: ['freestyle', 'mixed'],
  },
  single_arm: {
    id: 'single_arm',
    cn: '单臂划水',
    en: 'Single-arm Drill',
    distance: 50,
    unit: '米',
    intensity: 'moderate',
    cues: ['非划水手前伸', '专注划水轨迹', '每25米换边'],
    breathe: '向划水侧换气',
    aiTip: '单臂让你看清划水路径——入水、抱水、推水是否连贯。',
    strokes: ['freestyle', 'mixed'],
  },
  pull_buoy: {
    id: 'pull_buoy',
    cn: '夹板划手',
    en: 'Pull Buoy Pull',
    distance: 100,
    unit: '米',
    intensity: 'moderate',
    cues: ['夹板于大腿间', '专注划水', '减少打腿'],
    breathe: '每三划换气',
    aiTip: '划手组强化上肢，注意别因此牺牲身体旋转。',
    strokes: ['freestyle', 'backstroke', 'mixed'],
  },
  build_100: {
    id: 'build_100',
    cn: '渐加速 100m',
    en: 'Build 100m',
    distance: 100,
    unit: '米',
    intensity: 'hard',
    cues: ['前25轻松', '中50稳定', '后25加速'],
    breathe: '随强度调整',
    aiTip: '渐加速训练教会你在疲劳时仍保持技术。',
    strokes: ['freestyle', 'breaststroke', 'backstroke', 'butterfly', 'mixed'],
    levels: ['intermediate', 'advanced'],
  },
  sprint_25: {
    id: 'sprint_25',
    cn: '冲刺 25m',
    en: 'Sprint 25m',
    distance: 25,
    unit: '米',
    intensity: 'hard',
    cues: ['爆发出发', '最大划水频率', '全力打腿'],
    breathe: '可憋气或短促呼吸',
    aiTip: '短冲组练神经募集，组间休息要够，质量优先。',
    strokes: ['freestyle', 'breaststroke', 'backstroke', 'butterfly', 'mixed'],
    levels: ['intermediate', 'advanced'],
  },
  interval_50: {
    id: 'interval_50',
    cn: '间歇 50m',
    en: 'Interval 50m',
    distance: 50,
    unit: '米',
    intensity: 'moderate',
    cues: ['目标配速稳定', '转身不减速', '保持节奏'],
    breathe: '固定呼吸节奏',
    aiTip: '间歇训练的核心是「每趟质量一致」，不是越游越散。',
    strokes: ['freestyle', 'breaststroke', 'backstroke', 'mixed'],
  },
  rest_30: {
    id: 'rest_30',
    cn: '休息',
    en: 'Rest',
    duration: 30,
    unit: '秒',
    intensity: 'rest',
    cues: ['调整呼吸', '放松肩颈', '准备下一组'],
    breathe: '深吸慢呼',
    aiTip: '休息也是训练——心率降下来再出发，下一组才有效。',
  },
  rest_60: {
    id: 'rest_60',
    cn: '休息',
    en: 'Rest',
    duration: 60,
    unit: '秒',
    intensity: 'rest',
    cues: ['补水', '拉伸肩背', '回顾技术要点'],
    breathe: '深吸慢呼',
    aiTip: '长休息适合冲刺组；利用这分钟 mentally rehearse 下一趟。',
  },
  cool_down: {
    id: 'cool_down',
    cn: '放松游',
    en: 'Cool-down Swim',
    distance: 100,
    unit: '米',
    intensity: 'easy',
    cues: ['越游越慢', '长划水', '享受水感'],
    breathe: '深而慢',
    aiTip: '冷身帮助乳酸代谢，也让你带着好感觉离开泳池。',
    strokes: ['freestyle', 'backstroke', 'breaststroke', 'butterfly', 'mixed'],
  },
  sculling: {
    id: 'sculling',
    cn: '划水感知',
    en: 'Sculling',
    duration: 45,
    unit: '秒',
    intensity: 'easy',
    cues: ['八字划水', '感受水压', '保持头部稳定'],
    breathe: '轻松呼吸',
    aiTip: '划水感知是「找水感」的捷径——手掌永远是你的传感器。',
    strokes: ['freestyle', 'mixed'],
  },
  streamline: {
    id: 'streamline',
    cn: '流线型漂浮',
    en: 'Streamline Glide',
    reps: '6次',
    unit: '次',
    intensity: 'easy',
    cues: ['双手叠放前伸', '夹紧耳朵', '蹬壁后尽量远'],
    breathe: '出水前不呼吸',
    aiTip: '每次出发和转身都是免费的速度——流线型决定你能滑多远。',
    strokes: ['freestyle', 'backstroke', 'breaststroke', 'butterfly', 'mixed'],
  },
};

/** @type {Record<Stroke, { emoji: string, cn: string }>} */
export const STROKES = {
  freestyle: { emoji: '🏊', cn: '自由泳' },
  breaststroke: { emoji: '🐸', cn: '蛙泳' },
  backstroke: { emoji: '🔙', cn: '仰泳' },
  butterfly: { emoji: '🦋', cn: '蝶泳' },
  mixed: { emoji: '🌊', cn: '混合' },
};

/** @type {Record<Level, { cn: string, desc: string }>} */
export const LEVELS = {
  beginner: { cn: '入门', desc: '熟悉水性，建立基本节奏' },
  intermediate: { cn: '进阶', desc: '强化技术，提升耐力' },
  advanced: { cn: '高级', desc: '间歇冲刺，比赛配速' },
};

/** @type {Record<Goal, { cn: string, desc: string }>} */
export const GOALS = {
  technique: { cn: '技术', desc: '分解练习，修正动作' },
  endurance: { cn: '耐力', desc: '稳定配速，拉长距离' },
  sprint: { cn: '冲刺', desc: '短距爆发，间歇训练' },
  recovery: { cn: '恢复', desc: '低强度，放松身心' },
};

/** @type {Record<string, { name: string; template: string[] }>} */
export const PHASE_TEMPLATES = {
  warmup: {
    name: '陆上 + 水中热身',
    template: ['deck_jog', 'arm_circles', 'easy_swim', 'scapular_push'],
  },
  technique: {
    name: '技术分解',
    template: ['kickboard_kick', 'catch_up', 'fingertip_drag', 'single_arm', 'sculling', 'streamline'],
  },
  main: {
    name: '主训练组',
    template: ['interval_50', 'pull_buoy', 'build_100', 'sprint_25', 'rest_30', 'rest_60'],
  },
  cooldown: {
    name: '冷身放松',
    template: ['cool_down', 'sculling'],
  },
};

/**
 * @param {string} id
 * @returns {SwimExercise|null}
 */
export function getExercise(id) {
  return EXERCISE_POOL[id] ?? null;
}

/**
 * @param {Stroke} stroke
 * @param {Level} level
 * @returns {boolean}
 */
export function exerciseMatches(exercise, stroke, level) {
  if (exercise.strokes && !exercise.strokes.includes(stroke)) return false;
  if (exercise.levels && !exercise.levels.includes(level)) return false;
  return true;
}

/**
 * @param {string[]} ids
 * @param {Stroke} stroke
 * @param {Level} level
 * @returns {SwimExercise[]}
 */
export function resolveExercises(ids, stroke, level) {
  return ids
    .map((id) => getExercise(id))
    .filter((ex) => ex && exerciseMatches(ex, stroke, level));
}
