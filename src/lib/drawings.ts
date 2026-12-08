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

/** Design D's phone section (owner, Dec 2026: "modern, crisp, not a small sketch"): the same story as phoneDrawing, drawn as
 * polished illustrations: a phone and a monitor with depth, the encrypted line with a soft glow, the lock and the relay as
 * round badges. Colours come from the page (the D tokens and the home's app theme, styled in modern-d.css .pa), so it
 * follows dark, light and every app theme. Mirrored as a whole on right-to-left pages; labels are placed after the mirror. */
export function phoneArt(mode: 'home' | 'away', rtl: boolean, t: { phone: string; pc: string; relay: string; label: string }): string {
  const W = 760, H = 420, id = `pa-${mode}`;
  const u = (n: string) => `url(#${id}-${n})`;
  const defs = `<defs>
<linearGradient id="${id}-dev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s-dev1"/><stop offset="1" class="s-dev2"/></linearGradient>
<linearGradient id="${id}-scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="s-scr1"/><stop offset="1" class="s-scr2"/></linearGradient>
<linearGradient id="${id}-zone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s-zone1"/><stop offset="1" class="s-zone2"/></linearGradient>
<linearGradient id="${id}-badge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a74bff"/><stop offset="1" stop-color="#6d0fd8"/></linearGradient>
<linearGradient id="${id}-wire" gradientUnits="userSpaceOnUse" x1="100" y1="0" x2="660" y2="0"><stop offset="0" class="s-wire1"/><stop offset="0.5" class="s-wire2"/><stop offset="1" class="s-wire1"/></linearGradient>
<radialGradient id="${id}-halo"><stop offset="0" class="s-halo"/><stop offset="1" class="s-halo0"/></radialGradient>
<filter id="${id}-blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="${id}-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="12" class="s-shadow"/></filter>
</defs>`;

  // a phone: body with depth, screen with two chat bubbles, notch and side key
  const phone = (x: number, y: number, w = 96, h = 178) => `<g filter="${u('shadow')}">
<rect x="${x + w - 2}" y="${y + 46}" width="5" height="26" rx="2.5" class="pa-key"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${u('dev')}" class="pa-body"/>
<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="15" fill="${u('scr')}"/>
<rect x="${x + w / 2 - 14}" y="${y + 12}" width="28" height="8" rx="4" class="pa-notch"/>
<rect x="${x + 16}" y="${y + 40}" width="${w - 42}" height="20" rx="10" class="pa-bub"/>
<rect x="${x + 26}" y="${y + 70}" width="${w - 42}" height="20" rx="10" class="pa-bubme"/>
<rect x="${x + 16}" y="${y + 100}" width="${w - 52}" height="30" rx="10" class="pa-bub"/>
<rect x="${x + 16}" y="${y + h - 34}" width="${w - 32}" height="16" rx="8" class="pa-input"/>
</g>`;

  // a monitor: bezel, screen with a sidebar, a page and an answer bubble, neck and foot
  const monitor = (x: number, y: number, w: number, h: number) => {
    const cx = x + w / 2;
    return `<g filter="${u('shadow')}">
<path d="M${cx - 16} ${y + h - 4}h32l7 34h-46z" fill="${u('dev')}" class="pa-body"/>
<rect x="${cx - 52}" y="${y + h + 28}" width="104" height="10" rx="5" fill="${u('dev')}" class="pa-body"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${u('dev')}" class="pa-body"/>
<rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="8" fill="${u('scr')}"/>
<rect x="${x + 16}" y="${y + 18}" width="10" height="${h - 36}" rx="5" class="pa-side"/>
<rect x="${x + 36}" y="${y + 18}" width="${w * 0.42}" height="${h - 36}" rx="6" class="pa-page"/>
${[0, 1, 2, 3, 4].map((i) => `<rect x="${x + 44}" y="${y + 28 + i * 14}" width="${(i === 2 ? 0.2 : i === 4 ? 0.22 : 0.32) * w}" height="5" rx="2.5" class="${i === 2 ? 'pa-mark' : 'pa-line'}"/>`).join('')}
<rect x="${x + 44 + w * 0.42}" y="${y + 26}" width="${w * 0.36}" height="18" rx="9" class="pa-bubme"/>
<rect x="${x + 36 + w * 0.42}" y="${y + 52}" width="${w * 0.4}" height="34" rx="10" class="pa-bub"/>
</g>`;
  };
  // round badge with a padlock (the connection is end-to-end encrypted)
  const lock = (x: number, y: number, r = 22) => `<g>
<circle cx="${x}" cy="${y}" r="${r + 7}" class="pa-ring"/>
<circle cx="${x}" cy="${y}" r="${r}" fill="${u('badge')}" class="pa-badge"/>
<path d="M${x - 6.5} ${y - 2}v-5a6.5 6.5 0 0 1 13 0v5" class="pa-glyph"/>
<rect x="${x - 10}" y="${y - 2}" width="20" height="15" rx="3.5" fill="#fff"/>
<circle cx="${x}" cy="${y + 4.5}" r="2.2" fill="#6d0fd8"/>
</g>`;
  // the relay: a rounded node that passes on what it cannot read (arrows in and out)
  const relay = (x: number, y: number) => `<g filter="${u('shadow')}">
<rect x="${x - 40}" y="${y - 40}" width="80" height="80" rx="24" fill="${u('dev')}" class="pa-body"/>
<rect x="${x - 32}" y="${y - 32}" width="64" height="64" rx="18" class="pa-relay"/>
<path d="M${x - 15} ${y - 7}h28m-8 -8l8 8l-8 8M${x + 15} ${y + 9}h-28m8 -8l-8 8l8 8" class="pa-arrows"/>
</g>`;
  // the line between phone and PC: a soft glow under a crisp gradient stroke, dots at both ends
  const wire = (d: string, a: [number, number], b: [number, number]) =>
    `<path d="${d}" class="pa-glow" filter="${u('blur')}"/><path d="${d}" stroke="${u('wire')}" class="pa-wire"/>` +
    [a, b].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" class="pa-dot"/>`).join('');
  // the home: a roof and walls with rounded corners, filled faintly
  const house = (x: number, y: number, w: number, h: number, roof: number) =>
    `<path d="M${x} ${y + roof}L${x + w / 2} ${y}L${x + w} ${y + roof}V${y + h - 18}a18 18 0 0 1 -18 18H${x + 18}a18 18 0 0 1 -18 -18Z" fill="${u('zone')}" class="pa-zone"/>` +
    `<path d="M${x + w / 2 - 22} ${y + 34}l22 -14l22 14v16h-44z" class="pa-homeicon"/>`;

  let g = `<ellipse cx="${W / 2}" cy="${H / 2}" rx="${W * 0.46}" ry="${H * 0.42}" fill="${u('halo')}"/>`;
  const labels: { x: number; y: number; text: string }[] = [];
  if (mode === 'home') {
    g += house(50, 18, 660, 340, 120);
    g += wire('M238 246C310 246 360 222 452 222', [238, 246], [452, 222]);
    g += phone(140, 158) + monitor(460, 150, 216, 140) + lock(345, 234);
    labels.push({ x: 188, y: 402, text: t.phone }, { x: 568, y: 402, text: t.pc });
  } else {
    g += house(446, 54, 286, 304, 96);
    g += `<path d="M130 166C170 40 440 30 548 176" class="pa-dash"/>`;
    g += wire('M168 262H480', [168, 262], [480, 262]);
    g += phone(72, 170) + monitor(490, 186, 196, 128) + relay(330, 262) + lock(226, 262, 19) + lock(424, 262, 19);
    labels.push({ x: 330, y: 340, text: t.relay }, { x: 120, y: 402, text: t.phone }, { x: 588, y: 402, text: t.pc });
  }
  const fx = (v: number) => (rtl ? W - v : v);
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const text = labels.map((l) => `<text x="${fx(l.x)}" y="${l.y}" text-anchor="middle" class="pa-label">${esc(l.text)}</text>`).join('');
  const body = rtl ? `<g transform="translate(${W} 0) scale(-1 1)">${g}</g>` : g;
  const title = esc(t.label);
  return `<svg class="pa" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t" focusable="false"><title id="${id}-t">${title}</title>${defs}${body}${text}</svg>`;
}
