// Line drawings in the style of the "manual" design (design 4, Dec 2026): ink lines on paper, one accent colour.
// Used by the home page (the four setup steps, the phone section) and the phone page. Built at build time as inline SVG,
// so no file and no request. Shapes are drawn left to right and mirrored as a whole on right-to-left pages; text labels
// are placed after the mirror, so they read normally. Classes are styled in src/styles/desk.css (.dr ...).

const R = (x: number, y: number, w: number, h: number, c = 'f', r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
const L = (p: string, c = 'l') => `<path d="${p}" class="${c}"/>`;
const C = (x: number, y: number, r: number, c = 'f') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const rows = (x: number, y: number, w: number, n: number, g: number, c = 'd') => {
  let s = '';
  for (let i = 0; i < n; i++) s += L(`M${x} ${y + i * g}h${i === n - 1 ? Math.round(w * 0.6) : w}`, c);
  return s;
};
const arrow = (x1: number, y1: number, x2: number, c = 'v') => {
  const d = x2 > x1 ? -1 : 1;
  return L(`M${x1} ${y1}H${x2}M${x2 + d * 12} ${y1 - 9}L${x2} ${y1}L${x2 + d * 12} ${y1 + 9}`, c);
};
const tick = (x: number, y: number, s: number) => L(`M${x - s} ${y}l${s * 0.7} ${s * 0.75}l${s * 1.3} ${-s * 1.6}`, 'w');
const sheet = (x: number, y: number, w: number, h: number, marks: number[] = []) => {
  let s = L(`M${x} ${y}h${w - 18}l18 18v${h - 18}h-${w}z`, 'f') + L(`M${x + w - 18} ${y}v18h18`, 'l');
  const n = Math.floor((h - 38) / 16);
  for (let i = 0; i < n; i++) {
    const yy = y + 28 + i * 16, ww = (i % 4 === 3 ? 0.45 : 0.76) * w;
    if (marks.includes(i)) s += R(x + w * 0.1, yy - 7, ww + 6, 14, 'm');
    s += L(`M${x + w * 0.12} ${yy}h${Math.round(ww - 4)}`, 'd');
  }
  return s;
};
const monitor = (x: number, y: number, w: number, h: number) =>
  R(x, y, w, h, 'f', 5) + R(x + 9, y + 9, w - 18, h - 18, 'f') + L(`M${x + w * 0.42} ${y + h}l-6 22h${w * 0.16 + 12}l-6 -22z`, 'f') + L(`M${x + w * 0.22} ${y + h + 22}h${w * 0.56}`, 'l');
const handy = (x: number, y: number, w: number, h: number) => R(x, y, w, h, 'f', 9) + R(x + 6, y + 12, w - 12, h - 26, 'f') + L(`M${x + w * 0.4} ${y + h - 7}h${w * 0.2}`, 'd');
const house = (x: number, y: number, w: number, h: number) => L(`M${x} ${y + h}V${y + h * 0.36}L${x + w / 2} ${y}L${x + w} ${y + h * 0.36}V${y + h}Z`, 'l');
const tri = (x: number, y: number, r: number, white: boolean) => {
  let p = '';
  for (let i = 0; i < 3; i++) {
    const a = -Math.PI / 2 + i * 2.0944;
    p += `<circle cx="${(x + r * Math.cos(a)).toFixed(1)}" cy="${(y + r * Math.sin(a)).toFixed(1)}" r="${(r * 0.72).toFixed(1)}" class="${white ? 'w' : 'l'}" fill="none"/>`;
  }
  return p;
};
const chip = (x: number, y: number, s: number, c = 'f') => {
  let g = '';
  for (let i = 0; i < 4; i++) {
    const o = s * (0.2 + i * 0.2);
    g += L(`M${x + o} ${y - 12}v${s + 24}M${x - 12} ${y + o}h${s + 24}`, 'l');
  }
  return g + R(x, y, s, s, c, 4) + tri(x + s / 2, y + s / 2, s * 0.24, c === 'vf');
};
const lock = (x: number, y: number) => L(`M${x - 8} ${y}v-8a8 8 0 0 1 16 0v8`, 'l') + R(x - 13, y, 26, 20, 'vf', 2);

type Label = { x: number; y: number; text: string; size?: number };
function svg(w: number, h: number, g: string, rtl: boolean, opts: { labels?: Label[]; ticks?: [number, number, number][]; label?: string } = {}) {
  const fx = (v: number) => (rtl ? w - v : v);
  let s = '';
  for (const t of opts.labels ?? []) s += `<text x="${fx(t.x)}" y="${t.y}" font-size="${t.size ?? 20}" text-anchor="middle">${t.text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
  for (const [x, y, sz] of opts.ticks ?? []) s += tick(fx(x), y, sz);
  const body = rtl ? `<g transform="translate(${w} 0) scale(-1 1)">${g}</g>` : g;
  const a11y = opts.label ? `role="img" aria-label="${opts.label.replace(/"/g, '&quot;')}"` : 'aria-hidden="true"';
  return `<svg class="dr" viewBox="0 0 ${w} ${h}" ${a11y} focusable="false">${body}${s}</svg>`;
}

/** The four setup steps: add, read, ask, check. */
export function stepDrawing(n: 1 | 2 | 3 | 4, rtl: boolean): string {
  switch (n) {
    case 1:
      return svg(360, 280, L('M76 178V246H360', 'v') + R(60, 40, 84, 64, 'f') + L('M66 96l22 -26l16 16l14 -12l22 22', 'd') + C(120, 58, 7, 'f') + R(40, 64, 84, 64, 'f') + L('M50 96v0M58 88v16M66 80v32M74 90v12M82 76v40M90 86v20M98 92v8M106 84v24', 'l') + sheet(22, 84, 92, 104, [3]) + monitor(206, 56, 140, 100) + R(246, 94, 60, 9, 'k') + L('M276 106V144M264 134l12 12l12 -12', 'v') + arrow(128, 136, 194), rtl);
    case 2:
      return svg(360, 280, L('M0 246H360M170 246V214', 'v') + sheet(80, 14, 178, 200, [1, 4, 8]) + '<circle cx="212" cy="112" r="50" fill="none" class="l"/>' + L('M248 148L300 200', 'l') + L('M252 144l54 54l-8 8l-54 -54z', 'k') + L('M80 58H44M80 106H44M80 170H44', 'l') + R(16, 46, 28, 24, 'vf') + R(16, 94, 28, 24, 'vf') + R(16, 158, 28, 24, 'vf'), rtl);
    case 3:
      return svg(360, 280, L('M0 246H360M276 246V184', 'v') + L('M24 34H138V118H76L50 144V118H24Z', 'f') + arrow(150, 78, 194) + monitor(206, 56, 140, 100) + chip(257, 84, 38, 'vf'), rtl, { labels: [{ x: 81, y: 94, text: rtl ? '؟' : '?', size: 52 }] });
    default:
      return svg(360, 280, L('M0 246H296V206', 'v') + L('M18 34H150V156H86L58 186V156H18Z', 'f') + rows(36, 62, 94, 4, 18) + R(36, 130, 62, 14, 'vf') + arrow(112, 137, 190) + sheet(202, 18, 140, 170, [4]) + L('M219 110H318', 'v') + C(296, 230, 26, 'vf'), rtl, { ticks: [[294, 230, 11]] });
  }
}

/** Phone, connection line and computer: at home (one house, a direct encrypted line) or away (the relay in between). */
export function phoneDrawing(mode: 'home' | 'away', rtl: boolean, t: { phone: string; pc: string; relay: string; label: string }): string {
  const W = 760, H = 430, k = 1.35, fs = 28;
  let px = 90, y = 196, mx = 470, mw = 170, mh = 118;
  const pw = 56 * k, phh = 110 * k;
  let ly = y + phh * 0.42, g = '';
  const labels: Label[] = [];
  if (mode === 'home') {
    g += house(30, 8, 700, H - 58) + handy(px, y, pw, phh) + monitor(mx, y + 8, mw, mh) + L(`M${px + pw + 12} ${ly}H${mx - 12}`, 'v') + lock((px + pw + mx) / 2, ly - 8);
  } else {
    mx += 60; px -= 50; y += 10; mw -= 20; mh -= 10; ly = y + phh * 0.6;
    const x1 = px + pw + 10, x2 = mx - 60, mid = (x1 + x2) / 2, d = 34;
    g += house(mx - 52, 40, mw + 104, H - 50 - 40) + handy(px, y, pw, phh) + monitor(mx, y + 14, mw, mh);
    g += L(`M${x1} ${y + 18}C${x1 + 30 * k} ${y - 100 * k} ${x2 - 20 * k} ${y - 100 * k} ${mx - 8} ${y + 26}`, 'dash');
    g += L(`M${x1} ${ly}H${mx - 8}`, 'v') + L(`M${mid} ${ly - d}l${d} ${d}l${-d} ${d}l${-d} ${-d}z`, 'f') + lock(px + pw / 2, y + phh * 0.45) + lock(mx + mw / 2, y + 14 + mh * 0.5);
    labels.push({ x: mid, y: ly + d + 34, text: t.relay, size: fs });
  }
  labels.push({ x: px + pw / 2, y: H - 12, text: t.phone, size: fs }, { x: mx + mw / 2, y: H - 12, text: t.pc, size: fs });
  return svg(W, H, g, rtl, { labels, label: t.label });
}
