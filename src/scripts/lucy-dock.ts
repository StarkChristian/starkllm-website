// Lucy's dock: she stands in the bottom-right corner of every page. Small and always loaded; the chat panel loads on first use.
// Home page: she starts in the hero (slot) and walks down to the corner while the visitor scrolls (linked to the scroll position).
// She keeps off the footer and moves aside when links, buttons or fields would be under her. No words here: see src/i18n/lucy.ts.
// Phones and small tablets (under 768 px, "calm"): she stands still in the corner (CSS, with the iPhone safe area) and never
// moves while the visitor scrolls: no following the footer, no stepping aside, no tucking, no idle bobbing. On the first page
// of a visit she shows herself once, a little bigger and waving, then shrinks into the corner (not with reduced motion).
import { root, reduce, setHidden, readData } from './lucy-common';

const dock = document.querySelector<HTMLElement>('[data-lucy-dock]');
const btn = dock?.querySelector<HTMLButtonElement>('.lucy-dock-btn');
if (dock && btn) init(dock, btn);

function init(dock: HTMLElement, btn: HTMLButtonElement) {
  const svg = dock.querySelector('svg')!;
  const chip = document.querySelector<HTMLElement>('.lucy-chip');
  const slot = document.querySelector<HTMLElement>('[data-lucy-slot]');
  const hero = document.querySelector<HTMLElement>('.lucy-hero .lucy-bubble');
  const footer = document.querySelector('footer');
  const data = readData();
  const ASPECT = 1050 / 1080, M = 16;
  const BLOCK = 'a,button,input,select,textarea,summary,label,[role=button],[role=link]';
  const narrow = () => innerWidth < 600;
  const calm = () => innerWidth < 768;
  let intro = false;
  const TUCK = 10;   // px of her visible when she tucks into the page margin (narrower than the page padding)
  // right-to-left pages (ar, fa): her corner is the bottom-left one, and she steps aside to the right
  const home = document.documentElement.dir === 'rtl' ? -1 : 1;
  let side = home, lift = 0, tuck = false, state = '', raf = 0, idle = 0, p = 1;
  let chat: typeof import('./lucy-chat') | null = null, open = false;

  const size = () => (innerWidth < 600 ? 56 : 72);
  const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const setState = (s: string) => { if (s !== state) { state = s; svg.setAttribute('data-state', s); } };

  // where she stands when docked: corner, above the footer when it is on screen
  // tucked (phones, when every free spot would cover text): only a slice of her shows in the page margin
  function docked(w: number, s = side, l = lift, t = tuck) {
    const h = w * ASPECT;
    let y = innerHeight - M - h - l;
    if (footer) { const f = footer.getBoundingClientRect().top; if (f < innerHeight) y = Math.min(y, f - 12 - h); }
    const x = t ? (s > 0 ? innerWidth - TUCK : TUCK - w) : (s > 0 ? innerWidth - M - w : M);
    return { x, y: Math.max(8, y), w };
  }

  function frame() {
    raf = 0;
    const w = size();
    dock.classList.toggle('lucy-calm', calm());
    if (calm()) {
      // the corner comes from CSS (fixed, safe area): nothing here depends on the scroll position
      dock.style.width = w + 'px';
      dock.style.transform = '';
      dock.classList.remove('lucy-tucked');
      side = home; lift = 0; tuck = false; p = 1;
      setState(intro ? 'wave' : 'idle');
      if (chip) chip.style.bottom = '';
      if (open) chat?.place();
      return;
    }
    let pos = docked(w);
    p = 1;
    const hero0 = !!slot && !reduce && innerWidth >= 1040 && !!slot.offsetParent;   // narrow screens: she is docked from the start
    if (hero0 && slot) {
      const D = Math.min(innerHeight * 0.55, 420);
      p = Math.min(1, Math.max(0, scrollY / D));
      if (p < 1) {
        const r = slot.getBoundingClientRect(), e = ease(p);
        pos = { x: r.left + (pos.x - r.left) * e, y: r.top + (pos.y - r.top) * e, w: r.width + (w - r.width) * e };
      }
    }
    dock.style.width = pos.w + 'px';
    dock.style.transform = `translate3d(${Math.round(pos.x)}px,${Math.round(pos.y)}px,0)`;
    setState(p >= 1 ? 'idle' : p > 0 ? 'walk' : 'wave');
    if (hero && hero0) { hero.style.opacity = String(Math.max(0, 1 - p * 2)); hero.style.pointerEvents = p > 0.3 ? 'none' : ''; }
    if (chip && footer) { const f = footer.getBoundingClientRect().top; chip.style.bottom = Math.max(M, innerHeight - f + 12) + 'px'; }
    if (open) chat?.place();
  }
  const schedule = () => { if (!raf) raf = requestAnimationFrame(frame); };

  // after scrolling stops: if links, buttons or fields are under her, stand somewhere free (right edge higher up, then left)
  // phones: also the text itself. Each line's own boxes count (a Range over the text), not the whole block, so a short
  // right-to-left line leaves the left corner free while a line that runs under her does not.
  const MEDIA = 'img,picture,video,svg:not(.lucy),pre,table';
  // phones: the line boxes of every visible text on screen, read once per
  // settle. Nested inline text (strong, a, bdi inside a paragraph) counts too, not only the text right under a sampled point.
  let lines: DOMRect[] = [];
  function readLines() {
    lines = [];
    const top = 0;   // whole screen: near the footer she stands higher than her usual lifts
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      const el = n.parentElement;
      if (!el || !n.textContent?.trim() || el.closest('[data-lucy-dock],.lucy-panel,.lucy-chip,.lucy-host,script,style,noscript')) continue;
      const pr = el.getBoundingClientRect();
      if (pr.bottom < top || pr.top > innerHeight || !pr.width) continue;
      const g = document.createRange();
      g.selectNodeContents(n);
      for (const b of Array.from(g.getClientRects())) if (b.width && b.bottom > top && b.top < innerHeight) lines.push(b);
    }
  }
  const hitsText = (r: { x: number; y: number; w: number; h: number }) =>
    lines.some((b) => b.right > r.x - 4 && b.left < r.x + r.w + 4 && b.bottom > r.y - 4 && b.top < r.y + r.h + 4);
  function free(s: number, l: number) {
    const w = size(), h = w * ASPECT, d = docked(w, s, l, false), phone = narrow();
    const box = { x: d.x, y: d.y, w, h }, seen = new Set<Element>();
    if (phone && hitsText(box)) return false;
    const steps = phone ? [0, 1 / 3, 2 / 3, 1] : [0, 0.5, 1];
    for (const fx of steps) for (const fy of steps) {
      const x = Math.min(innerWidth - 1, Math.max(0, d.x + fx * w)), y = Math.min(innerHeight - 1, Math.max(0, d.y + fy * h));
      for (const el of document.elementsFromPoint(x, y)) {
        if (seen.has(el) || el.closest('[data-lucy-dock],.lucy-panel,.lucy-chip,.lucy-host')) continue;
        seen.add(el);
        if (el.closest(BLOCK)) return false;
        if (phone && el.closest(MEDIA)) return false;
      }
    }
    return true;
  }
  function settle() {
    if (open || p < 1 || document.hidden || calm()) return;
    if (narrow()) readLines();
    const options: [number, number][] = [[home, 0], [home, 80], [home, 160], [-home, 0], [-home, 80], [-home, 160], [home, 240], [-home, 240]];
    const pick = options.find(([s, l]) => free(s, l));
    const t = !pick && narrow();
    const [s, l] = pick || options[0];
    if (s === side && l === lift && t === tuck) return;
    side = s; lift = l; tuck = t;
    dock.classList.toggle('lucy-tucked', t);
    if (!reduce) { dock.classList.add('lucy-shift'); setTimeout(() => dock.classList.remove('lucy-shift'), 450); }
    schedule();
  }
  const later = () => { clearTimeout(idle); idle = window.setTimeout(settle, 220); };

  addEventListener('scroll', () => { schedule(); later(); }, { passive: true });
  addEventListener('resize', () => { schedule(); later(); });
  // phones: the one short appearance per visit (sessionStorage; blocked storage just means she appears on every page)
  let seen = false;
  try { seen = sessionStorage.getItem('lucy-intro') === '1'; sessionStorage.setItem('lucy-intro', '1'); } catch { /* storage blocked */ }
  if (calm() && !reduce && !seen && root.getAttribute('data-lucy') !== 'off') {
    intro = true;
    dock.classList.add('lucy-intro');
    const end = () => { if (!intro) return; intro = false; dock.classList.remove('lucy-intro'); schedule(); };
    dock.addEventListener('animationend', (e) => { if (e.target === dock) end(); });
    setTimeout(end, 3200);   // in case the animation never runs (hidden tab)
  }
  root.classList.add('lucy-js');
  frame();
  setTimeout(settle, 500);
  setTimeout(settle, 1600);   // again once fonts and pictures have taken their place

  // the chat panel (lazy)
  async function toggleChat() {
    chat = chat || (await import('./lucy-chat'));
    chat.toggle({
      data: data!, btn,
      onState(o: boolean) { open = o; btn.setAttribute('aria-expanded', String(o)); root.classList.toggle('lucy-chat-open', o); if (!o) later(); },
    });
  }
  btn.addEventListener('click', toggleChat);
  document.addEventListener('click', (e) => {
    const t = e.target as Element | null;
    if (t?.closest('[data-lucy-open]')) toggleChat();
    else if (t?.closest('[data-lucy-toggle]')) { chat?.close(); setHidden(root.getAttribute('data-lucy') !== 'off'); }
    else if (t?.closest('[data-lucy-tour]')) chat?.close();
  });
}
