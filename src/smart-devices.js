/** Watch / glasses narrow layout detection */

/**
 * @returns {boolean}
 */
export function isWatchMode() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 280px), (max-height: 300px)').matches;
}

/**
 * @returns {boolean}
 */
export function isGlassesMode() {
  if (typeof window === 'undefined') return false;
  const w = window.innerWidth;
  const h = window.innerHeight;
  return w <= 640 && h <= 400 && w / h > 2;
}

/**
 * @param {() => void} onPrev
 * @param {() => void} onNext
 * @param {() => void} onToggle
 */
export function setupMediaSession(onPrev, onNext, onToggle) {
  if (!('mediaSession' in navigator)) return;

  navigator.mediaSession.metadata = new MediaMetadata({
    title: '游泳教练',
    artist: 'Swim Coach',
    album: '训练',
  });

  navigator.mediaSession.setActionHandler('previoustrack', () => onPrev());
  navigator.mediaSession.setActionHandler('nexttrack', () => onNext());
  navigator.mediaSession.setActionHandler('play', () => onToggle());
  navigator.mediaSession.setActionHandler('pause', () => onToggle());

  // silent audio keeps media keys alive on some devices
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    gain.gain.value = 0.001;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
  } catch {
    /* optional */
  }
}

/**
 * @returns {string}
 */
export function deviceLabel() {
  if (isWatchMode()) return '⌚ 手表';
  if (isGlassesMode()) return '👓 眼镜';
  if (/android|iphone|ipad/i.test(navigator.userAgent)) return '📱 手机';
  return '🖥 桌面';
}
