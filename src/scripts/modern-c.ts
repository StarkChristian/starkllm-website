// Concept C and D: the light on the gold mark of the hero and the leaning glass cards of C.

// The light on the mark, as in the app (frontend/src/utils/brandMark.js and BrandMark.jsx): every 9 to 14 s, not
// like a clock; only while the page is visible and never with reduced motion (then the mark stays still). The class
// is taken away when the star, which ends last, has finished, so nothing moves between two runs.
export const nextShine = (random = Math.random) => Math.round(9000 + random() * 5000);
export const mayShine = (doc: { hidden: boolean }, win: { matchMedia?: (q: string) => { matches: boolean } }) =>
  !doc.hidden && !win.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function initC() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mark = document.querySelector<HTMLElement>('[data-mark]');
  const star = mark?.querySelector<HTMLElement>('.c-star');
  if (mark && star) {
    star.addEventListener('animationend', () => mark.classList.remove('shine'));
    const plan = () => window.setTimeout(() => {
      if (mayShine(document, window)) mark.classList.add('shine');
      plan();
    }, nextShine());
    plan();
  }
  // glass cards lean towards the pointer
  const cards = document.querySelector<HTMLElement>('[data-tilt]');
  if (cards && !calm && matchMedia('(pointer: fine)').matches) {
    cards.addEventListener('pointermove', (e) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('.c-card');
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty('--rx', `${(((e.clientY - r.top) / r.height) - 0.5) * -8}deg`);
      t.style.setProperty('--ry', `${(((e.clientX - r.left) / r.width) - 0.5) * 10}deg`);
    });
    cards.addEventListener('pointerout', (e) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('.c-card');
      if (t && !t.contains(e.relatedTarget as Node)) { t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); }
    });
  }
}
