/** @typedef {import('./workouts.js').Stroke} Stroke */

/**
 * @typedef {object} SwimVideo
 * @property {string} id
 * @property {string} title
 * @property {string} titleEn
 * @property {string} bvid B 站 BV 号
 * @property {number} [page=1] 分 P 序号（合集内某一集）
 * @property {string} [cover] 封面图 URL
 * @property {string} [channel]
 * @property {string} [durationLabel]
 * @property {Stroke[]} [strokes]
 * @property {string[]} [tags]
 */

/** @type {Record<string, SwimVideo>} */
export const VIDEO_CATALOG = {
  kickboard_beginner: {
    id: 'kickboard_beginner',
    title: '浮板打腿入门',
    titleEn: 'Kickboard Kick Basics',
    bvid: 'BV1cYAZzoEYK',
    cover: 'http://i1.hdslb.com/bfs/archive/a5e18a5249be1b38db5b3a9b97637016d5859357.jpg',
    channel: '游泳教学',
    durationLabel: '12:00',
    strokes: ['freestyle', 'mixed'],
    tags: ['kickboard', 'flutter kick'],
  },
  freestyle_technique: {
    id: 'freestyle_technique',
    title: '自由泳完整分解',
    titleEn: 'Freestyle Full Breakdown',
    bvid: 'BV1L5411h7T3',
    cover: 'http://i2.hdslb.com/bfs/archive/667efafe95f1173c57c9cb17e137982d8138bcc9.jpg',
    channel: 'Swimgym',
    durationLabel: '18:00',
    strokes: ['freestyle', 'mixed'],
    tags: ['freestyle', 'body position', 'breathing'],
  },
  freestyle_breakdown: {
    id: 'freestyle_breakdown',
    title: '自由泳手臂与配合',
    titleEn: 'Freestyle Arms & Timing',
    bvid: 'BV1wv4y1F7Pg',
    page: 3,
    cover: 'http://i2.hdslb.com/bfs/archive/2b59e391fbcbd12789caa636c58f82e24a5f19ff.jpg',
    channel: '双旭教游泳',
    durationLabel: '09:42',
    strokes: ['freestyle', 'mixed'],
    tags: ['single arm', 'catch'],
  },
  catch_up: {
    id: 'catch_up',
    title: '前交叉分解游',
    titleEn: 'Catch-up Drill',
    bvid: 'BV1M5411E7a6',
    page: 21,
    cover: 'http://i1.hdslb.com/bfs/archive/2bd53db3b6a51b3a860069135a96fbfae8ed1229.jpg',
    channel: '梦觉教游泳',
    durationLabel: '05:37',
    strokes: ['freestyle', 'mixed'],
    tags: ['catch-up', 'drill'],
  },
  high_elbow: {
    id: 'high_elbow',
    title: '高肘抱水技术',
    titleEn: 'High Elbow Catch',
    bvid: 'BV12JZcYwE3V',
    cover: 'http://i1.hdslb.com/bfs/archive/bc9e9c039216fb82d5011579907c0fc3cbddbe47.jpg',
    channel: '游泳技术指南',
    durationLabel: '15:00',
    strokes: ['freestyle', 'mixed'],
    tags: ['fingertip drag', 'catch-up', 'high elbow'],
  },
  breaststroke_kick: {
    id: 'breaststroke_kick',
    title: '蛙泳蹬腿详解',
    titleEn: 'Breaststroke Kick',
    bvid: 'BV1ib411p7MD',
    cover: 'http://i2.hdslb.com/bfs/archive/b690f8349e8a5ac77ad27784fec10da118a9c3bb.jpg',
    channel: 'Aimee游泳学堂',
    durationLabel: '03:24',
    strokes: ['breaststroke', 'mixed'],
    tags: ['breast kick'],
  },
  breaststroke_full: {
    id: 'breaststroke_full',
    title: '蛙泳标准动作示范',
    titleEn: 'Breaststroke Demo',
    bvid: 'BV1Gb411s79U',
    cover: 'http://i2.hdslb.com/bfs/archive/7ba93350e219bd2fbdb17c64ab3a8219d551fe6f.jpg',
    channel: 'Aimee游泳学堂',
    durationLabel: '00:18',
    strokes: ['breaststroke', 'mixed'],
    tags: ['breaststroke', 'timing'],
  },
  breast_kick_back: {
    id: 'breast_kick_back',
    title: '反蛙泳蹬腿练习',
    titleEn: 'Breast Kick on Back',
    bvid: 'BV1Ts411h7r6',
    page: 8,
    cover: 'http://i0.hdslb.com/bfs/archive/69f46dfe751b23067cfa19f4a102aad98d622897.jpg',
    channel: '梦觉教游泳',
    durationLabel: '02:58',
    strokes: ['breaststroke', 'mixed'],
    tags: ['breast kick', 'drill'],
  },
  backstroke_kick: {
    id: 'backstroke_kick',
    title: '仰泳腿部动作',
    titleEn: 'Backstroke Kick',
    bvid: 'BV1Ts411h7r6',
    page: 3,
    cover: 'http://i0.hdslb.com/bfs/archive/69f46dfe751b23067cfa19f4a102aad98d622897.jpg',
    channel: '梦觉教游泳',
    durationLabel: '06:07',
    strokes: ['backstroke', 'mixed'],
    tags: ['back kick'],
  },
  backstroke_stroke: {
    id: 'backstroke_stroke',
    title: '仰泳划手技术',
    titleEn: 'Backstroke Pull',
    bvid: 'BV1Ts411h7r6',
    page: 6,
    cover: 'http://i0.hdslb.com/bfs/archive/69f46dfe751b23067cfa19f4a102aad98d622897.jpg',
    channel: '梦觉教游泳',
    durationLabel: '08:28',
    strokes: ['backstroke', 'mixed'],
    tags: ['backstroke'],
  },
  butterfly_kick: {
    id: 'butterfly_kick',
    title: '蝶泳打腿压水',
    titleEn: 'Butterfly Dolphin Kick',
    bvid: 'BV1GL411j7Ln',
    cover: 'http://i0.hdslb.com/bfs/archive/2ab081455d84ee709a3bc9240f8731ae498b49db.jpg',
    channel: '梦觉教游泳',
    durationLabel: '07:31',
    strokes: ['butterfly', 'mixed'],
    tags: ['dolphin kick', 'fly kick'],
  },
  dryland_kick: {
    id: 'dryland_kick',
    title: '陆上打腿热身',
    titleEn: 'Dryland Kick Warmup',
    bvid: 'BV1cYAZzoEYK',
    cover: 'http://i1.hdslb.com/bfs/archive/a5e18a5249be1b38db5b3a9b97637016d5859357.jpg',
    channel: '游泳教学',
    durationLabel: '12:00',
    strokes: ['freestyle', 'mixed'],
    tags: ['warmup', 'dryland'],
  },
  streamline: {
    id: 'streamline',
    title: '流线型与出发',
    titleEn: 'Streamline & Start',
    bvid: 'BV1Ts411h7r6',
    page: 9,
    cover: 'http://i0.hdslb.com/bfs/archive/69f46dfe751b23067cfa19f4a102aad98d622897.jpg',
    channel: '梦觉教游泳',
    durationLabel: '10:43',
    strokes: ['freestyle', 'backstroke', 'breaststroke', 'butterfly', 'mixed'],
    tags: ['streamline', 'body position'],
  },
  sculling: {
    id: 'sculling',
    title: '抱水划水技术',
    titleEn: 'Catch & Pull Feel',
    bvid: 'BV12JZcYwE3V',
    cover: 'http://i1.hdslb.com/bfs/archive/bc9e9c039216fb82d5011579907c0fc3cbddbe47.jpg',
    channel: '游泳技术指南',
    durationLabel: '15:00',
    strokes: ['freestyle', 'mixed'],
    tags: ['sculling', 'feel'],
  },
  easy_swim: {
    id: 'easy_swim',
    title: '轻松游：水感与节奏',
    titleEn: 'Easy Swim Feel',
    bvid: 'BV1L5411h7T3',
    cover: 'http://i2.hdslb.com/bfs/archive/667efafe95f1173c57c9cb17e137982d8138bcc9.jpg',
    channel: 'Swimgym',
    durationLabel: '18:00',
    strokes: ['freestyle', 'backstroke', 'breaststroke', 'butterfly', 'mixed'],
    tags: ['easy', 'warmup'],
  },
  interval_pacing: {
    id: 'interval_pacing',
    title: '冲刺与配速训练',
    titleEn: 'Sprint & Pacing',
    bvid: 'BV1M5411E7a6',
    page: 29,
    cover: 'http://i1.hdslb.com/bfs/archive/2bd53db3b6a51b3a860069135a96fbfae8ed1229.jpg',
    channel: '梦觉教游泳',
    durationLabel: '08:47',
    strokes: ['freestyle', 'mixed'],
    tags: ['interval', 'sprint', 'build'],
  },
};

/** @type {Record<string, string>} exerciseId → video catalog key */
export const EXERCISE_VIDEO_MAP = {
  deck_jog: 'dryland_kick',
  arm_circles: 'dryland_kick',
  scapular_push: 'high_elbow',
  easy_swim: 'easy_swim',
  kickboard_kick: 'kickboard_beginner',
  breast_kick: 'breaststroke_kick',
  back_kick: 'backstroke_kick',
  fly_kick: 'butterfly_kick',
  catch_up: 'catch_up',
  fingertip_drag: 'high_elbow',
  single_arm: 'freestyle_breakdown',
  pull_buoy: 'freestyle_breakdown',
  build_100: 'interval_pacing',
  sprint_25: 'interval_pacing',
  interval_50: 'interval_pacing',
  cool_down: 'easy_swim',
  sculling: 'sculling',
  streamline: 'streamline',
};

/** @type {Record<Stroke, string>} */
export const STROKE_DEFAULT_VIDEO = {
  freestyle: 'freestyle_technique',
  breaststroke: 'breaststroke_full',
  backstroke: 'backstroke_stroke',
  butterfly: 'butterfly_kick',
  mixed: 'freestyle_technique',
};

/**
 * @param {string} catalogKey
 * @returns {SwimVideo|null}
 */
export function getVideo(catalogKey) {
  return VIDEO_CATALOG[catalogKey] ?? null;
}

/**
 * @param {string} exerciseId
 * @param {Stroke} [stroke='freestyle']
 * @returns {SwimVideo|null}
 */
export function resolveVideoForExercise(exerciseId, stroke = 'freestyle') {
  const key = EXERCISE_VIDEO_MAP[exerciseId];
  if (key) {
    const v = getVideo(key);
    if (v) return v;
  }
  const fallbackKey = STROKE_DEFAULT_VIDEO[stroke] ?? STROKE_DEFAULT_VIDEO.freestyle;
  return getVideo(fallbackKey);
}

/**
 * @param {Stroke} stroke
 * @returns {SwimVideo[]}
 */
export function listVideosForStroke(stroke) {
  return Object.values(VIDEO_CATALOG).filter(
    (v) => !v.strokes || v.strokes.includes(stroke),
  );
}

/**
 * @param {SwimVideo} video
 * @returns {number}
 */
export function videoPage(video) {
  return video.page && video.page > 1 ? video.page : 1;
}

/**
 * @param {SwimVideo} video
 * @returns {string}
 */
export function bilibiliEmbedUrl(video) {
  const page = videoPage(video);
  const params = new URLSearchParams({
    isOutside: 'true',
    bvid: video.bvid,
    page: String(page),
    high_quality: '1',
    danmaku: '0',
    autoplay: '0',
  });
  return `https://player.bilibili.com/player.html?${params.toString()}`;
}

/**
 * @param {SwimVideo} video
 * @returns {string}
 */
export function bilibiliThumbnailUrl(video) {
  if (video.cover) return video.cover;
  return `https://api.bilibili.com/x/web-interface/view?bvid=${video.bvid}`;
}

/**
 * @param {SwimVideo} video
 * @returns {string}
 */
export function bilibiliWatchUrl(video) {
  const page = videoPage(video);
  const base = `https://www.bilibili.com/video/${video.bvid}`;
  return page > 1 ? `${base}?p=${page}` : base;
}
