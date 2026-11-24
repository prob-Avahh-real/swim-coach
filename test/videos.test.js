import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  VIDEO_CATALOG,
  EXERCISE_VIDEO_MAP,
  resolveVideoForExercise,
  listVideosForStroke,
  bilibiliEmbedUrl,
  bilibiliThumbnailUrl,
  bilibiliWatchUrl,
} from '../src/videos.js';
import { EXERCISE_POOL } from '../src/workouts.js';

describe('videos', () => {
  it('catalog has entries with valid bvid', () => {
    assert.ok(Object.keys(VIDEO_CATALOG).length >= 10);
    for (const v of Object.values(VIDEO_CATALOG)) {
      assert.match(v.bvid, /^BV[\w]+$/);
      assert.ok(v.title.length > 0);
    }
  });

  it('every mapped exercise resolves to a video', () => {
    for (const exId of Object.keys(EXERCISE_VIDEO_MAP)) {
      assert.ok(EXERCISE_POOL[exId], `missing exercise ${exId}`);
      const video = resolveVideoForExercise(exId, 'freestyle');
      assert.ok(video, `no video for ${exId}`);
    }
  });

  it('stroke fallback works for unmapped rest exercises', () => {
    const v = resolveVideoForExercise('rest_30', 'breaststroke');
    assert.ok(v);
    assert.ok(v.strokes?.includes('breaststroke') || v.id === 'breaststroke_full');
  });

  it('listVideosForStroke filters by stroke', () => {
    const fly = listVideosForStroke('butterfly');
    assert.ok(fly.length >= 1);
    assert.ok(fly.every((v) => !v.strokes || v.strokes.includes('butterfly')));
  });

  it('bilibili urls are well-formed', () => {
    const v = VIDEO_CATALOG.catch_up;
    assert.match(bilibiliEmbedUrl(v), /player\.bilibili\.com\/player\.html\?.*bvid=BV1M5411E7a6/);
    assert.match(bilibiliEmbedUrl(v), /page=21/);
    assert.match(bilibiliThumbnailUrl(v), /^http/);
    assert.equal(bilibiliWatchUrl(v), 'https://www.bilibili.com/video/BV1M5411E7a6?p=21');
    assert.equal(bilibiliWatchUrl(VIDEO_CATALOG.freestyle_technique), 'https://www.bilibili.com/video/BV1L5411h7T3');
  });
});
