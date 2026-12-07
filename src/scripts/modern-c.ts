// Concept C and D: the WebGL knot (started at once, with motion allowed) and the leaning glass cards of C.
import { runKnot } from './modern-c-gl';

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
  // WebGL knot, started at once: the picture under it (img.c-fallback) is the same knot pre-rendered at frame 0, so the
  // canvas fades in over an identical image. Reduced motion keeps that image; without WebGL the flat mark is shown.
  const canvas = knot?.querySelector<HTMLCanvasElement>('canvas');
  const img = knot?.querySelector<HTMLImageElement>('.c-fallback');
  const still = location.hash === '#knot-still';
  if (canvas && (!calm || still)) {
    const ok = runKnot(canvas, ptr, { still, onFirst: () => knot!.classList.add('gl-on') });
    if (!ok && img) { img.removeAttribute('srcset'); img.src = '/assets/logo-f-dark.svg'; img.classList.add('flat'); }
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
