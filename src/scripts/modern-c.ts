// Concept C: the WebGL knot (loaded when idle, with motion allowed) and the leaning glass cards.
export function initC() {
  const knot = document.querySelector<HTMLElement>('[data-knot]');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // pointer position for the knot (eased in the WebGL loop)
  const ptr = { x: 0, y: 0 };
  if (knot && !calm && matchMedia('(pointer: fine)').matches) {
    addEventListener('pointermove', (e) => {
      ptr.x = (e.clientX / innerWidth) * 2 - 1;
      ptr.y = (e.clientY / innerHeight) * 2 - 1;
    }, { passive: true });
  }
  // WebGL knot: only with motion allowed and a WebGL context; loaded when the page is idle
  const canvas = knot?.querySelector<HTMLCanvasElement>('canvas');
  const start = () => {
    if (!canvas) return;
    import('./modern-c-gl').then(({ runKnot }) => {
      if (runKnot(canvas, ptr)) knot!.classList.add('gl-on');
    });
  };
  if (canvas && !calm) {
    const go = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 300));
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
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
