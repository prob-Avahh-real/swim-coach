import {
  bilibiliEmbedUrl,
  bilibiliThumbnailUrl,
  bilibiliWatchUrl,
} from './videos.js';

/** @typedef {import('./videos.js').SwimVideo} SwimVideo */

/** @type {SwimVideo|null} */
let currentVideo = null;
/** @type {(() => void)|null} */
let onOpen = null;
/** @type {(() => void)|null} */
let onClose = null;

const $ = (id) => document.getElementById(id);

/**
 * @param {{ onOpen?: () => void, onClose?: () => void }} [hooks]
 */
export function initVideoPlayer(hooks = {}) {
  onOpen = hooks.onOpen ?? null;
  onClose = hooks.onClose ?? null;

  $('video-modal-close')?.addEventListener('click', closeVideoModal);
  $('video-modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target === $('video-modal-backdrop')) closeVideoModal();
  });
  $('video-open-external')?.addEventListener('click', () => {
    if (currentVideo) window.open(bilibiliWatchUrl(currentVideo), '_blank', 'noopener');
  });
}

/**
 * @param {SwimVideo} video
 */
export function openVideoModal(video) {
  currentVideo = video;
  const backdrop = $('video-modal-backdrop');
  const iframe = /** @type {HTMLIFrameElement|null} */ ($('video-iframe'));
  const title = $('video-modal-title');
  const meta = $('video-modal-meta');

  if (!backdrop || !iframe || !title) return;

  title.textContent = video.title;
  const pageHint = video.page && video.page > 1 ? `P${video.page}` : '';
  meta.textContent = [video.channel, video.durationLabel, pageHint].filter(Boolean).join(' · ');
  iframe.src = bilibiliEmbedUrl(video);
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  onOpen?.();
}

export function closeVideoModal() {
  const backdrop = $('video-modal-backdrop');
  const iframe = /** @type {HTMLIFrameElement|null} */ ($('video-iframe'));
  if (!backdrop) return;

  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  if (iframe) iframe.src = '';
  currentVideo = null;
  onClose?.();
}

export function isVideoModalOpen() {
  return $('video-modal-backdrop')?.classList.contains('open') ?? false;
}

/**
 * @param {SwimVideo} video
 * @param {string} [onClickAttr='']
 * @returns {string}
 */
export function renderVideoThumbHtml(video, onClickAttr = '') {
  const thumb = bilibiliThumbnailUrl(video);
  return `
    <button type="button" class="video-thumb" ${onClickAttr} aria-label="播放教学视频：${video.title}">
      <img src="${thumb}" alt="" loading="lazy" referrerpolicy="no-referrer" />
      <span class="video-badge">哔哩哔哩</span>
      <span class="video-play">▶</span>
      <span class="video-thumb-label">${video.title}</span>
    </button>`;
}

/**
 * @param {SwimVideo[]} videos
 * @param {(video: SwimVideo) => void} onPick
 */
export function renderVideoLibrary(videos, onPick) {
  const el = $('video-library');
  if (!el) return;

  el.innerHTML = videos.map((v) => {
    const thumb = bilibiliThumbnailUrl(v);
    return `
      <button type="button" class="lib-video" data-vid="${v.id}">
        <img src="${thumb}" alt="" loading="lazy" referrerpolicy="no-referrer" />
        <span class="lib-badge">B站</span>
        <span class="lib-play">▶</span>
        <span class="lib-title">${v.title}</span>
        <span class="lib-meta">${v.channel ?? ''} ${v.durationLabel ?? ''}</span>
      </button>`;
  }).join('');

  el.querySelectorAll('.lib-video').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-vid');
      const video = videos.find((v) => v.id === id);
      if (video) onPick(video);
    });
  });
}

export function getCurrentVideo() {
  return currentVideo;
}
