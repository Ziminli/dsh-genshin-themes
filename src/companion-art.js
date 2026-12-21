// Real cutout animation and matching static poses; no timers to advance frames.
// motions[companion][pose|-still] → WebP data URL, one set per companion.
const motions = __MOTIONS__;
const characters = Object.keys(motions);

const sipMs = 5600;
function useReducedMotion() {
  const media = React.useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)'), []);
  return React.useSyncExternalStore(React.useCallback(fn => {
    media.addEventListener('change', fn);
    return () => media.removeEventListener('change', fn);
  }, [media]), () => media.matches);
}
function motionKey(character, mood, animate, right) {
  const pose = mood === 'walk' && right ? 'walk-right' : mood;
  return pose + (animate ? '' : '-still');
}
// Identical WebP URLs can share a playback clock in Chromium. Give each
// summon and nod its own clock, including replays from the preview buttons.
let playback = 0;
function motionSource(character, key) {
  const url = motions[character][key] ?? motions.zhongli[key];
  return /^(done|command[123])$/.test(key) ? url.replace(';base64,', ';play=' + (++playback) + ';base64,') : url;
}
function CompanionArt({ character, mood, animate, right = false }) {
  const key = motionKey(character, mood, animate, right);
  const src = React.useMemo(() => motionSource(character, key), [character, key]);
  return h('img', { key, className: 'tt-portrait', src, alt: '', draggable: false,
    width: 160, height: 188, 'aria-hidden': true, 'data-mood': mood, 'data-companion': character });
}
