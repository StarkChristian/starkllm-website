// Concept B, the playground: everything is scripted and local. No AI, no request, nothing stored.
type Letter = { tab: string; from: string; subj: string; html: string[]; fields: { k: string; v: string; line: number }[]; dl: number; warn?: string; q: string; a: string; src: string };
type Data = { letters: Letter[]; ui: { found: string; deadline: string; safe: string; warnH: string; ask: string; src: string; states: string[] } };

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const icon = (p: string, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const SHIELD = '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>';
const ALERT = '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.01"/>';

/* ---- sample letters ---------------------------------------------------------------------------------------- */
export function initLab() {
  const lab = document.querySelector<HTMLElement>('[data-lab]');
  const raw = document.getElementById('b-data');
  if (!lab || !raw) return;
  const data = JSON.parse(raw.textContent || '{}') as Data;
  const panel = lab.querySelector<HTMLElement>('#b-panel')!;
  const tabs = [...lab.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const $ = (k: string) => panel.querySelector<HTMLElement>(`[data-f="${k}"]`)!;
  let typing = 0;

  const verdict = (l: Letter) => l.warn
    ? `<div class="b-warn">${icon(ALERT, 20)}<div><b>${esc(data.ui.warnH)}</b><p>${esc(l.warn)}</p></div></div>`
    : `<p class="b-safe">${icon(SHIELD)}${esc(data.ui.safe)}</p>`;

  const show = (i: number, focus = false) => {
    const l = data.letters[i];
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
    if (focus) tabs[i].focus();
    panel.setAttribute('aria-labelledby', tabs[i].id);
    panel.classList.toggle('scam', !!l.warn);
    $('from').textContent = l.from;
    $('subj').textContent = l.subj;
    $('lines').innerHTML = l.html.map((h, n) => `<p class="b-l" style="--i:${n}">${h}</p>`).join('');
    $('fields').innerHTML = l.fields.map((f, n) => `<div class="${n === l.dl ? 'dl' : ''}" style="--i:${n};--at:${f.line}"><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('');
    $('verdict').innerHTML = verdict(l);
    $('q').textContent = l.q;
    $('a').textContent = l.a;
    $('src').textContent = l.src;
    $('ans').hidden = true;
    clearTimeout(typing);
    panel.classList.remove('run');
    void panel.offsetWidth;
    panel.classList.add('run');
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => show(i)));
  lab.querySelector('[role="tablist"]')!.addEventListener('keydown', (e) => {
    const k = (e as KeyboardEvent).key;
    const cur = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    const rtl = document.dir === 'rtl';
    const next = k === 'ArrowDown' || k === (rtl ? 'ArrowLeft' : 'ArrowRight') ? cur + 1 : k === 'ArrowUp' || k === (rtl ? 'ArrowRight' : 'ArrowLeft') ? cur - 1 : k === 'Home' ? 0 : k === 'End' ? tabs.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    show((next + tabs.length) % tabs.length, true);
  });

  // Ask: the answer is typed out, then the source chip appears
  panel.querySelector('[data-ask]')!.addEventListener('click', () => {
    const cur = data.letters[tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')];
    const ans = $('ans');
    const p = $('a');
    ans.hidden = false;
    ans.classList.remove('done');
    clearTimeout(typing);
    if (calm()) { p.textContent = cur.a; ans.classList.add('done'); return; }
    const chars = Array.from(cur.a);
    let n = 0;
    const tick = () => {
      n = Math.min(chars.length, n + 2);
      p.innerHTML = `${esc(chars.slice(0, n).join(''))}<span class="b-rest">${esc(chars.slice(n).join(''))}</span>`;
      if (n < chars.length) typing = window.setTimeout(tick, 22);
      else { p.textContent = cur.a; ans.classList.add('done'); }
    };
    tick();
  });
  $('ans').hidden = true;
  // the letter cards in the hero open their letter in the lab
  document.querySelectorAll<HTMLElement>('[data-open]').forEach((a) => a.addEventListener('click', () => show(Number(a.dataset.open))));
}

/* ---- privacy switch and network drawing ---------------------------------------------------------------------- */
export function initNet() {
  const box = document.querySelector<HTMLElement>('[data-net]');
  const raw = document.getElementById('b-data');
  if (!box || !raw) return;
  const states = (JSON.parse(raw.textContent || '{}') as Data).ui.states;
  const net = box.querySelector<HTMLElement>('.b-net')!;
  const svg = box.querySelector<SVGSVGElement>('.b-wires')!;
  const outs = [...box.querySelectorAll<HTMLElement>('.b-outs li')];
  const pc = box.querySelector<HTMLElement>('.b-pc')!;
  const status = box.querySelector<HTMLElement>('[data-status]')!;
  const NS = 'http://www.w3.org/2000/svg';

  const draw = () => {
    const r = net.getBoundingClientRect();
    const p = pc.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
    svg.innerHTML = '';
    const ob = outs.map((o) => o.getBoundingClientRect());
    if (ob.length > 1 && Math.abs(ob[0].left - ob[1].left) < 2 && ob[1].top > ob[0].bottom - 1) {
      // narrow screens: one column of cards; each wire leaves on the free side and runs down in its own lane to the
      // PC box. The top card takes the outermost lane, so no wire crosses another one or a card.
      const rtl = getComputedStyle(net).direction === 'rtl';
      const dir = rtl ? -1 : 1;
      const edge = (rtl ? Math.min(...ob.map((b) => b.left)) : Math.max(...ob.map((b) => b.right))) - r.left;
      const n = ob.length, gapX = 14, lane = 18, rad = 8, y2 = p.top - r.top;
      const seg = (d: string, cls: string) => { const e = document.createElementNS(NS, 'path'); e.setAttribute('d', d); e.setAttribute('class', cls); svg.append(e); };
      ob.forEach((b, i) => {
        const x1 = (rtl ? b.left : b.right) - r.left, y1 = b.top + b.height / 2 - r.top;
        const lx = edge + dir * (gapX + (n - 1 - i) * lane);
        const next = i + 1 < n ? ob[i + 1].top + ob[i + 1].height / 2 - r.top : y2;
        const my = (y1 + next) / 2;
        seg(`M${x1} ${y1}H${lx - dir * rad}Q${lx} ${y1} ${lx} ${y1 + rad}V${my}`, 'w w1');
        seg(`M${lx} ${my}V${y2}`, 'w w2');
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('class', 'cut');
        g.setAttribute('transform', `translate(${lx} ${my})`);
        g.innerHTML = '<circle r="11"/><path d="M-4-4l8 8M4-4l-8 8"/>';
        svg.append(g);
      });
      return;
    }
    outs.forEach((o, i) => {
      const b = o.getBoundingClientRect();
      const x1 = b.left + b.width / 2 - r.left, y1 = b.bottom - r.top;
      // land in the same left-to-right order as the cards (in RTL the first card is on the right), so wires never cross
      const k = ob.filter((q) => q.left < b.left).length;
      const x2 = p.left + p.width * (0.2 + (0.6 * k) / Math.max(1, outs.length - 1)) - r.left, y2 = p.top - r.top;
      const my = (y1 + y2) / 2;
      // cubic from the node down to the PC, split at t = 0.5 so the cut opens in the middle
      const P = [[x1, y1], [x1, my], [x2, my], [x2, y2]];
      const mid = (a: number[], c: number[]) => [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
      const a1 = mid(P[0], P[1]), b1 = mid(P[1], P[2]), c1 = mid(P[2], P[3]);
      const a2 = mid(a1, b1), b2 = mid(b1, c1), m = mid(a2, b2);
      const seg = (d: string, cls: string) => { const e = document.createElementNS(NS, 'path'); e.setAttribute('d', d); e.setAttribute('class', cls); svg.append(e); };
      seg(`M${x1} ${y1}C${a1} ${a2} ${m}`, 'w w1');
      seg(`M${m}C${b2} ${c1} ${x2} ${y2}`, 'w w2');
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'cut');
      g.setAttribute('transform', `translate(${m[0]} ${m[1]})`);
      g.innerHTML = '<circle r="11"/><path d="M-4-4l8 8M4-4l-8 8"/>';
      svg.append(g);
    });
  };
  // wires between the chips in the PC box: documents -> search index -> AI model, locked chips -> AI model
  const chips = pc.querySelector<HTMLElement>('.b-chips');
  const pcw = pc.querySelector<SVGSVGElement>('.b-pcw');
  const drawPc = () => {
    if (!chips || !pcw) return;
    const get = (n: string) => chips.querySelector<HTMLElement>(`[data-n="${n}"]`);
    const els = ['doc', 'idx', 'model', 'clip', 'folder'].map(get);
    if (els.some((e) => !e)) return;
    chips.classList.remove('stack');
    if (chips.scrollWidth > chips.clientWidth + 1) chips.classList.add('stack');
    const h = pc.getBoundingClientRect();
    type R = { l: number; r: number; t: number; b: number; x: number; y: number };
    const [D, I, M, C, F] = els.map((e): R => {
      const b = e!.getBoundingClientRect();
      const l = b.left - h.left, t = b.top - h.top;
      return { l, r: l + b.width, t, b: t + b.height, x: l + b.width / 2, y: t + b.height / 2 };
    });
    const rtl = getComputedStyle(pc).direction === 'rtl';
    const row = Math.abs(D.y - I.y) < 4;
    const f = (n: number) => Math.round(n * 10) / 10;
    const cub = (p: number[][]) => `M${f(p[0][0])} ${f(p[0][1])}C${p.slice(1).map((q) => `${f(q[0])} ${f(q[1])}`).join(' ')}`;
    const midOf = (p: number[][]) => [(p[0][0] + 3 * p[1][0] + 3 * p[2][0] + p[3][0]) / 8, (p[0][1] + 3 * p[1][1] + 3 * p[2][1] + p[3][1]) / 8];
    // horizontal step between two chips in one row (works both ways, so RTL needs nothing extra)
    const hz = (a: R, b: R) => { const fw = b.x > a.x, x1 = fw ? a.r : a.l, x2 = fw ? b.l : b.r, mx = (x1 + x2) / 2; return [[x1, a.y], [mx, a.y], [mx, b.y], [x2, b.y]]; };
    // vertical step from the bottom of a to the top of b (or from the top of a up to the bottom of b)
    const vt = (a: R, b: R, x2 = b.x) => { const up = b.y < a.y, y1 = up ? a.t : a.b, y2 = up ? b.b : b.t, my = (y1 + y2) / 2; return [[a.x, y1], [a.x, my], [x2, my], [x2, y2]]; };
    const main = row ? [hz(D, I), hz(I, M)] : [vt(D, I), vt(I, M)];
    let locked: number[][][];
    if (row) {
      const s = C.x < M.x ? -1 : 1;
      locked = [vt(C, M, M.x + s * 9), vt(F, M, M.x - s * 9)];
    } else {
      // stacked: the clipboard sits right under the model, the folder line goes round it on the free side
      const ex = rtl ? Math.min(C.l, F.l, M.l) - 22 : Math.max(C.r, F.r, M.r) + 22;
      const fx = rtl ? F.l : F.r, mx = rtl ? M.l : M.r;
      locked = [vt(C, M), [[fx, F.y], [ex, F.y], [ex, M.y], [mx, M.y]]];
    }
    // one continuous path (it runs behind the index chip), so the single light dot travels the whole way
    const mainD = main.map(cub).join('').replace(/(\d)M(?=-?\d)/g, '$1L');
    let out = `<path class="pw-main" d="${mainD}"/>`;
    locked.forEach((p) => {
      const [x, y] = midOf(p);
      out += `<path class="pw-lk" d="${cub(p)}"/><g class="pw-lock" transform="translate(${f(x)} ${f(y)})"><circle r="8.5"/><path d="M-2.6-0.8v-1.6a2.6 2.6 0 0 1 5.2 0v1.6"/><rect x="-3.8" y="-0.8" width="7.6" height="5.2" rx="1"/></g>`;
    });
    // the light dot runs over the main path; CSS shows it only without reduced motion
    out += `<path class="pw-dot" pathLength="100" d="${mainD}"/>`;
    pcw.setAttribute('viewBox', `0 0 ${f(h.width)} ${f(h.height)}`);
    pcw.innerHTML = out;
  };
  const set = (lvl: number) => {
    box.dataset.level = String(lvl);
    status.textContent = states[lvl] ?? '';
    requestAnimationFrame(drawPc);
  };
  box.querySelectorAll<HTMLInputElement>('input[name="b-level"]').forEach((inp) => inp.addEventListener('change', () => set(Number(inp.value))));
  const all = () => { draw(); drawPc(); };
  all();
  new ResizeObserver(() => all()).observe(net);
  document.fonts?.ready.then(all);
}

/* ---- the 23 themes ------------------------------------------------------------------------------------------- */
export function initThemes() {
  const grid = document.querySelector<HTMLElement>('[data-themes]');
  if (!grid) return;
  const btns = [...grid.querySelectorAll<HTMLButtonElement>('[role="radio"]')];
  const name = document.querySelector<HTMLElement>('[data-tname]');
  const root = document.documentElement;
  const apply = (b: HTMLButtonElement) => {
    const [id, light, bg, card, text, muted, acc, bright, line, on] = JSON.parse(b.dataset.t!) as [string, boolean, ...string[]];
    const s = root.style;
    s.setProperty('--t-bg', bg); s.setProperty('--t-card', card); s.setProperty('--t-text', text); s.setProperty('--t-muted', muted);
    s.setProperty('--t-acc', acc); s.setProperty('--t-bright', bright); s.setProperty('--t-line', line); s.setProperty('--t-on', on);
    s.setProperty('--t-hi', light ? acc : bright);
    root.dataset.scheme = light ? 'light' : 'dark';
    root.dataset.theme = id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg);
    btns.forEach((x) => { const on = x === b; x.setAttribute('aria-checked', String(on)); x.tabIndex = on ? 0 : -1; });
    if (name) name.textContent = b.querySelector('.b-swn')?.textContent ?? '';
  };
  const pick = (b: HTMLButtonElement, e?: MouseEvent) => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || calm()) { apply(b); return; }
    const r = b.getBoundingClientRect();
    const x = e && e.clientX ? e.clientX : r.left + r.width / 2;
    const y = e && e.clientY ? e.clientY : r.top + r.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('b-vt');
    const t = doc.startViewTransition(() => apply(b));
    t.ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)', pseudoElement: '::view-transition-new(root)' })
        .finished.finally(() => root.classList.remove('b-vt'));
    });
  };
  btns.forEach((b) => b.addEventListener('click', (e) => pick(b, e)));
  grid.addEventListener('keydown', (e) => {
    const k = e.key;
    const cur = btns.findIndex((b) => b.getAttribute('aria-checked') === 'true');
    const rtl = document.dir === 'rtl';
    const cols = Math.max(1, Math.round(grid.clientWidth / (btns[0].getBoundingClientRect().width || 1)));
    const delta = k === (rtl ? 'ArrowLeft' : 'ArrowRight') ? 1 : k === (rtl ? 'ArrowRight' : 'ArrowLeft') ? -1 : k === 'ArrowDown' ? cols : k === 'ArrowUp' ? -cols : 0;
    if (!delta) return;
    e.preventDefault();
    const n = btns[Math.min(btns.length - 1, Math.max(0, cur + delta))];
    n.focus();
    pick(n);
  });
}
