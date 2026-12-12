// The page background of design D (owner's wish, Dec 2026: "like starkagent.de, a little less transparent"): a fixed grid of
// faint monospace characters behind everything; around the mouse pointer they light up in the page's accent (violet by
// default, the chosen app theme's accent on the home) and fade back slowly after the pointer moves on. Own code, same idea.
// Cheap by design: the glyphs come from a small pre-drawn strip (drawImage, no text layout per frame), only the cells that
// change are redrawn, the loop (about 33 steps a second) runs only while something fades, and nothing runs in a hidden tab.
// - reduced motion: the grid is drawn once and stays still;
// - no mouse (phones, tablets): the still grid plus a slow shimmer of a few characters, 8 steps a second;
// - light theme: dark violet characters at a lower strength (light characters would vanish on a light page);
// - the canvas is aria-hidden, takes no pointer events and sits under every element (z-index -1, see site-d.css).

const GLYPHS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const CW = 9; // cell width, CSS px
const CH = 16; // cell height, CSS px
const FONT = '12px ui-monospace, SFMono-Regular, Menlo, Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace';
const REACH = 300; // px around the pointer that light up
const FALL = 146; // falloff exp(-(d / FALL) ^ POW)
const POW = 2.2;
const DECAY = 0.955; // glow kept per 16.7 ms after the pointer moved on (about 1.5 s to fade)
const EPS = 0.004; // below this a glow counts as gone
const STEP = 30; // ms between glow steps (about 33 per second: smooth enough for a fade, half the work of 60)
// falloff by distance in whole pixels, worked out once
const FALLOFF = Float32Array.from({ length: REACH + 1 }, (_, d) => Math.exp(-Math.pow(d / FALL, POW)));

type Look = { rgb: string; base: (rare: boolean) => number; peak: number; tw: number };
// dark: about 1.75 x starkagent.de (0.005-0.015, 7 % at 0.022-0.04 there), so the grid is faint but clearly there
const DARK: Look = { rgb: '', base: (rare) => (rare ? 0.04 + Math.random() * 0.03 : 0.009 + Math.random() * 0.017), peak: 0.23, tw: 0.16 };
// light: dark violet characters; dark ink on a light page reads stronger, so lower values give the same faint grid
const LIGHT: Look = { rgb: '', base: (rare) => (rare ? 0.035 + Math.random() * 0.025 : 0.008 + Math.random() * 0.014), peak: 0.15, tw: 0.1 };

const rgbOf = (s: string): [number, number, number] | null => {
  const m = s.match(/[\d.]+/g);
  return m && m.length >= 3 ? [Number(m[0]), Number(m[1]), Number(m[2])] : null;
};
const lum = ([r, g, b]: [number, number, number]) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const mix = (a: [number, number, number], b: [number, number, number], t: number) => a.map((x, i) => Math.round(x * t + b[i] * (1 - t))).join(',');

export function initBackdrop() {
  const canvas = document.querySelector<HTMLCanvasElement>('canvas.bg-cipher');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');

  let dpr = 1, W = 0, H = 0, cols = 0, rows = 0;
  let ch = new Uint8Array(0), base = new Float32Array(0), glow = new Float32Array(0), tw = new Float32Array(0);
  // what each cell shows now (alpha in 1/255 steps, 0 = empty): a cell is drawn again only when this changes
  let shown = new Uint8Array(0);
  let look: Look = DARK, key = '';
  const atlas = document.createElement('canvas');
  const actx = atlas.getContext('2d')!;

  // colours: the accent and the page background as the browser resolved them (light-dark(), app themes, toggle)
  const readLook = () => {
    const acc = rgbOf(getComputedStyle(canvas).color) ?? [183, 140, 255];
    const bg = rgbOf(getComputedStyle(document.body).backgroundColor) ?? [7, 9, 15];
    const light = lum(bg) > 0.5;
    const rgb = light ? mix(acc, [21, 18, 31], 0.7) : mix(acc, [236, 232, 255], 0.42);
    return { light, rgb };
  };
  const drawAtlas = () => {
    atlas.width = Math.ceil(GLYPHS.length * CW * dpr);
    atlas.height = Math.ceil(CH * dpr);
    actx.setTransform(dpr, 0, 0, dpr, 0, 0);
    actx.clearRect(0, 0, GLYPHS.length * CW, CH);
    actx.font = FONT;
    actx.textBaseline = 'top';
    actx.fillStyle = `rgb(${look.rgb})`;
    for (let i = 0; i < GLYPHS.length; i++) {
      const w = actx.measureText(GLYPHS[i]).width;
      actx.fillText(GLYPHS[i], i * CW + (CW - w) / 2, 2);
    }
  };
  const fill = () => {
    const n = cols * rows;
    ch = new Uint8Array(n); base = new Float32Array(n); glow = new Float32Array(n); tw = new Float32Array(n); shown = new Uint8Array(n);
    for (let i = 0; i < n; i++) { ch[i] = (Math.random() * GLYPHS.length) | 0; base[i] = look.base(Math.random() < 0.07); }
  };
  const gw = () => CW * dpr, gh = () => CH * dpr;
  // redraw the cells c0..c1 x r0..r1 (inclusive) whose look changed (all of them with force); cells never overlap
  const paint = (c0: number, c1: number, r0: number, r1: number, force = false) => {
    c0 = Math.max(0, c0); r0 = Math.max(0, r0); c1 = Math.min(cols - 1, c1); r1 = Math.min(rows - 1, r1);
    if (c1 < c0 || r1 < r0) return;
    if (force) ctx.clearRect(c0 * CW, r0 * CH, (c1 - c0 + 1) * CW, (r1 - r0 + 1) * CH);
    const sw = gw(), sh = gh();
    for (let r = r0; r <= r1; r++) {
      for (let c = c0, i = r * cols + c0; c <= c1; c++, i++) {
        const a = Math.min(1, base[i] + glow[i] + tw[i]);
        const q = a < 0.003 ? 0 : Math.max(1, Math.round(a * 255));
        if (!force && q === shown[i]) continue;
        if (!force) ctx.clearRect(c * CW, r * CH, CW, CH);
        shown[i] = q;
        if (!q) continue;
        ctx.globalAlpha = q / 255;
        ctx.drawImage(atlas, ch[i] * sw, 0, sw, sh, c * CW, r * CH, CW, CH);
      }
    }
    ctx.globalAlpha = 1;
  };
  const paintAll = () => paint(0, cols - 1, 0, rows - 1, true);

  const setup = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / CW); rows = Math.ceil(H / CH);
    const l = readLook();
    look = { ...(l.light ? LIGHT : DARK), rgb: l.rgb };
    key = `${l.light}|${l.rgb}`;
    drawAtlas();
    fill();
    paintAll();
    canvas.classList.add('on');
  };
  setup();

  // size: the canvas is 100% x 100lvh, so the phone's address bar coming and going does not resize it
  let sizeT = 0, lastW = W, lastH = H;
  new ResizeObserver(() => {
    clearTimeout(sizeT);
    sizeT = window.setTimeout(() => {
      if (canvas.clientWidth === lastW && canvas.clientHeight === lastH && Math.min(2, devicePixelRatio || 1) === dpr) return;
      lastW = canvas.clientWidth; lastH = canvas.clientHeight;
      setup();
    }, 150);
  }).observe(canvas);
  // theme: the toggle (data-theme), an app theme on the home (style, data-scheme) recolour the characters
  let themeT = 0;
  new MutationObserver(() => {
    cancelAnimationFrame(themeT);
    themeT = requestAnimationFrame(() => {
      const l = readLook();
      const k = `${l.light}|${l.rgb}`;
      if (k === key) return;
      const wasLight = key.startsWith('true');
      key = k;
      look = { ...(l.light ? LIGHT : DARK), rgb: l.rgb };
      if (wasLight !== l.light) for (let i = 0; i < base.length; i++) base[i] = look.base(Math.random() < 0.07);
      drawAtlas();
      paintAll();
    });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-scheme', 'style', 'class'] });

  if (calm) return;

  // ---- pointer glow (mouse and pen only) -----------------------------------------------------------------------------
  let px = -1e5, py = -1e5, raf = 0, last = 0;
  // the cells that still glow (or did last frame): grows with the pointer, shrinks as they fade
  let box: [number, number, number, number] | null = null;
  const stampBox = (): [number, number, number, number] => [Math.floor((px - REACH) / CW), Math.floor((px + REACH) / CW), Math.floor((py - REACH) / CH), Math.floor((py + REACH) / CH)];
  const frame = (t: number) => {
    raf = 0;
    if (last && t - last < STEP - 2) { raf = requestAnimationFrame(frame); return; }
    const dt = last ? Math.min(80, t - last) : STEP;
    last = t;
    const k = Math.pow(DECAY, dt / 16.667);
    const on = px > -1e4;
    let b = box;
    if (on) { const s = stampBox(); b = b ? [Math.min(b[0], s[0]), Math.max(b[1], s[1]), Math.min(b[2], s[2]), Math.max(b[3], s[3])] : s; }
    if (!b) { last = 0; return; }
    const c0 = Math.max(0, b[0]), c1 = Math.min(cols - 1, b[1]), r0 = Math.max(0, b[2]), r1 = Math.min(rows - 1, b[3]);
    let changed = false, n0 = 1e9, n1 = -1, m0 = 1e9, m1 = -1;
    const pk = look.peak;
    for (let r = r0; r <= r1; r++) {
      const dy = (r * CH + CH / 2 - py);
      for (let c = c0, i = r * cols + c0; c <= c1; c++, i++) {
        const old = glow[i];
        let v = old * k;
        if (on) {
          const dx = c * CW + CW / 2 - px;
          const d2 = dx * dx + dy * dy;
          if (d2 < REACH * REACH) {
            const s = pk * FALLOFF[Math.sqrt(d2) | 0];
            if (s > v) v = s;
          }
        }
        if (v < EPS) v = 0;
        if (Math.abs(v - old) > 0.002) {
          changed = true;
          // now and then a lit character turns into another one
          if (v > 0.12 && v < old && Math.random() < 0.01) ch[i] = (Math.random() * GLYPHS.length) | 0;
        }
        glow[i] = v;
        if (v > 0) { if (c < n0) n0 = c; if (c > n1) n1 = c; if (r < m0) m0 = r; if (r > m1) m1 = r; }
      }
    }
    if (changed) paint(c0, c1, r0, r1);
    box = n1 >= 0 ? [n0, n1, m0, m1] : null;
    // a resting pointer leaves a steady glow: nothing changes, so the loop stops until the pointer moves again
    if (changed) raf = requestAnimationFrame(frame); else last = 0;
  };
  const kick = () => { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    px = e.clientX; py = e.clientY;
    kick();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { px = -1e5; py = -1e5; kick(); });
  addEventListener('blur', () => { px = -1e5; py = -1e5; kick(); });

  // ---- shimmer: a few characters brighten and change, slowly (8 steps a second; phones get fewer) ------------------
  const live: { i: number; t: number; len: number; amp: number }[] = [];
  let tick = 0;
  const step = () => {
    const want = mouse.matches ? 10 : 6;
    for (let j = live.length - 1; j >= 0; j--) {
      const s = live[j];
      s.t += 125;
      const p = s.t / s.len;
      const i = s.i;
      tw[i] = p >= 1 ? 0 : s.amp * Math.sin(Math.PI * p);
      const c = i % cols, r = (i / cols) | 0;
      paint(c, c, r, r, true);
      if (p >= 1) live.splice(j, 1);
    }
    if (live.length < want && Math.random() < 0.5) {
      const i = (Math.random() * cols * rows) | 0;
      if (!live.some((s) => s.i === i)) {
        ch[i] = (Math.random() * GLYPHS.length) | 0;
        live.push({ i, t: 0, len: 2000 + Math.random() * 2500, amp: look.tw * (0.5 + Math.random() * 0.5) });
      }
    }
  };
  const run = () => { if (!tick) tick = window.setInterval(step, 125); };
  const stop = () => { clearInterval(tick); tick = 0; cancelAnimationFrame(raf); raf = 0; last = 0; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else { run(); if (box) kick(); } });
  if (!document.hidden) run();
}
