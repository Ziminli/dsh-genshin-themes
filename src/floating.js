function FloatingPet({ value, activity = 'idle' }) {
  return value.state.pet ? h(RoamingPet, { ...value.state, activity }) : null;
}

function RoamingPet({ motion, walk, activity, companion }) {
  const storage = 'dsh.teyvat-themes.pet-position.v1';
  const root = React.useRef(null), button = React.useRef(null), menu = React.useRef(null);
  const drag = React.useRef(null), moved = React.useRef(false);
  const point = React.useRef(null), bounds = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  const [gesture, setGesture] = React.useState(null);
  const [rest, setRest] = React.useState('idle');
  const [hover, setHover] = React.useState(false);
  const [keyboard, setKeyboard] = React.useState(false);
  const [held, setHeld] = React.useState(false);
  const [right, setRight] = React.useState(false);
  const reduced = useReducedMotion();
  const animate = motion && !reduced;
  const free = animate && activity === 'idle' && !open && !hover && !held && !keyboard;
  const roaming = free && walk;
  const resting = free && !walk;
  const manual = open && gesture?.name;
  React.useLayoutEffect(() => { if (activity !== 'idle') setGesture(null); }, [activity]);
  const mood = held ? 'held' : manual || (activity !== 'idle' ? activity : roaming ? 'walk' : resting ? rest : 'idle');
  // Personal lines belong to the companion; session status lines are shared.
  const line = name => /^(idle|tea|wave)$/.test(name) ? ct(companion, name + 'Line') : t(name + 'Line');
  const hint = activity === 'idle' ? ct(companion, 'petHint') : ct(companion, 'petHint') + ' · ' + t(activity + 'Line');
  // One pending timeout at most. Interrupting rest cancels the entire sequence.
  React.useEffect(() => {
    setRest('idle');
    if (!resting) return;
    const sequence = [['tea', 8000], ['idle', sipMs], ['sleep', 24000], ['idle', 12000], ['tea', 18000]];
    let timer;
    function schedule(i) {
      const [next, delay] = sequence[i];
      timer = window.setTimeout(() => {
        setRest(next);
        schedule(i === sequence.length - 1 ? 1 : i + 1);
      }, delay);
    }
    schedule(0);
    return () => window.clearTimeout(timer);
  }, [resting]);
  React.useEffect(() => {
    if (!open || !gesture) return;
    const timer = window.setTimeout(() => setGesture(null), gesture.name === 'tea' ? sipMs : 3600);
    return () => window.clearTimeout(timer);
  }, [open, gesture]);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  function save() {
    try { window.localStorage.setItem(storage, JSON.stringify(point.current)); } catch {}
  }
  function place(x, y) {
    const b = bounds.current;
    x = clamp(x, 6, b.right); y = clamp(y, b.top, b.bottom);
    point.current = { x, y };
    root.current.style.transform = `translate3d(${x}px,${y}px,0)`;
    if (menu.current) {
      const m = menu.current;
      const above = y - b.top > window.innerHeight - y - b.h;
      m.style.left = clamp(x + (b.w - m.offsetWidth) / 2, 6, innerWidth - m.offsetWidth - 6) - x + 'px';
      m.style.top = clamp(above ? y - m.offsetHeight - 6 : y + b.h + 6, b.top, innerHeight - m.offsetHeight - 6) - y + 'px';
    }
  }
  React.useLayoutEffect(() => {
    function resize() {
      const w = button.current.offsetWidth, h = button.current.offsetHeight;
      const right = innerWidth - w - 6, bottom = innerHeight - h - 6;
      bounds.current = { w, h, right, bottom, top: clamp(bottom, 6, 40) };
      const p = point.current;
      if (Number.isFinite(p?.x) && Number.isFinite(p?.y)) place(p.x, p.y);
      else place(right - 14, bottom - 120);
    }
    try { point.current = JSON.parse(window.localStorage.getItem(storage)); } catch {}
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  React.useLayoutEffect(() => {
    if (!open) return;
    const adjust = () => place(point.current.x, point.current.y);
    adjust();
    const observer = new ResizeObserver(adjust);
    observer.observe(menu.current);
    const outside = e => { if (!root.current.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside, true);
    return () => { observer.disconnect(); document.removeEventListener('pointerdown', outside, true); };
  }, [open]);
  React.useLayoutEffect(() => {
    if (!roaming) return;
    let frame, last = performance.now(), target = null;
    function tick(now) {
      const b = bounds.current, p = point.current;
      if (target?.area !== b) {
        target = { area: b, x: p.x > b.right / 2 ? 6 : b.right,
          y: clamp(p.y + (Math.random() - .5) * 64, b.top, b.bottom) };
        setRight(target.x > p.x);
      }
      const dx = target.x - p.x, dy = target.y - p.y;
      const distance = Math.hypot(dx, dy);
      const step = Math.min(64, now - last) * 0.022;
      last = now;
      if (distance <= step) { place(target.x, target.y); target = null; }
      else place(p.x + dx * step / distance, p.y + dy * step / distance);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [roaming]);
  function start(e) {
    if (!e.isPrimary || e.button !== 0 || drag.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    moved.current = false;
    drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, ...point.current };
  }
  function move(e) {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    const dx = e.clientX - d.startX, dy = e.clientY - d.startY;
    if (!moved.current) {
      if (Math.hypot(dx, dy) < 4) return;
      moved.current = true;
      setHeld(true);
      setOpen(false);
    }
    place(d.x + dx, d.y + dy);
  }
  function end(e) {
    if (drag.current?.id !== e.pointerId) return;
    drag.current = null;
    setHeld(false);
    if (moved.current) save();
  }
  function key(e) {
    if (e.key === 'Escape' && open) {
      e.stopPropagation(); setOpen(false); button.current.focus(); return;
    }
    if (e.target !== button.current || e.altKey || e.metaKey || e.ctrlKey) return;
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!dir) return;
    e.preventDefault(); e.stopPropagation(); setKeyboard(true);
    const step = e.shiftKey ? 40 : 8;
    place(point.current.x + dir[0] * step, point.current.y + dir[1] * step);
    save();
  }
  const action = (name, onClick) => h('button', { type: 'button', onClick }, ct(companion, name));
  return h('div', { ref: root, className: 'tt-rover', 'data-walk': roaming, 'data-motion': animate,
    onPointerEnter: e => { if (e.pointerType !== 'touch') setHover(true); }, onPointerLeave: () => setHover(false),
    onKeyDown: key, onFocus: e => setKeyboard(e.target.matches(':focus-visible')),
    onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) { setKeyboard(false); setOpen(false); } }
  },
    h('style', null, `
      .tt-rover{position:fixed;left:0;top:0;pointer-events:none;user-select:none;-webkit-app-region:no-drag;color:var(--dsw-alias-label-primary)}
      .tt-rover button{font:inherit;color:inherit;cursor:pointer;border-radius:10px}
      .tt-rover button:focus-visible{outline:2px solid var(--dsw-alias-label-secondary);outline-offset:2px}
      .tt-rover .tt-grip{display:block;pointer-events:auto;touch-action:none;cursor:grab;width:min(112px,26vw,34vh);height:auto;aspect-ratio:160/188;background:none;border:0;padding:0;filter:drop-shadow(0 4px 3px #41260e38)}
      .tt-rover .tt-grip:active{cursor:grabbing}.tt-rover .tt-grip *{pointer-events:none}
      .tt-rover .tt-portrait{width:100%;height:auto;display:block}
      .tt-rover .tt-talk{position:absolute;pointer-events:auto;width:min(206px,calc(100vw - 12px));max-height:calc(100vh - 48px);overflow:auto;box-sizing:border-box;padding:10px;border-radius:14px;background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l1);box-shadow:0 6px 20px #26160826;font:12px/1.5 system-ui,sans-serif}
      .tt-talk [role=status]{margin:0 2px 8px}.tt-rover .tt-choices{display:grid;grid-template-columns:1fr 1fr;gap:5px}.tt-rover .tt-choices button{padding:4px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2)}.tt-rover .tt-choices button:hover{border-color:var(--dsw-alias-label-secondary)}
    `),
    h('span', { role: 'status', style: { position: 'absolute', width: 1, height: 1, clipPath: 'inset(50%)', overflow: 'hidden' } },
      activity !== 'idle' && t(activity + 'Line')),
    h('button', { ref: button, type: 'button', className: 'tt-grip', title: hint, 'aria-label': hint, 'aria-expanded': open,
      onPointerDown: start, onPointerMove: move, onPointerUp: end, onPointerCancel: end, onLostPointerCapture: end,
      onClick: e => { if (e.detail && moved.current) return; setGesture(null); setOpen(!open); }
    }, h(CompanionArt, { character: companion, mood, animate, right, key: gesture?.id })),
    open && h('div', { className: 'tt-talk', role: 'group', ref: menu, 'aria-label': t('pet') },
      h('div', { style: { marginBottom: 8 }, 'aria-live': manual ? 'polite' : 'off' }, line(manual || activity)),
      h('div', { className: 'tt-choices' },
        action('tea', () => setGesture(g => ({ name: 'tea', id: (g?.id || 0) + 1 }))),
        action('greet', () => setGesture(g => ({ name: 'wave', id: (g?.id || 0) + 1 }))),
        (animate || walk) && action(walk ? 'stay' : 'walk', () => {
          save(); choose({ ...state, walk: !walk }); setOpen(false); setKeyboard(false); button.current.blur();
        }),
        action('hide', () => { save(); choose({ ...state, pet: false }); }))));
}
