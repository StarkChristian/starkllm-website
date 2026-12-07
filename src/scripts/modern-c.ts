// Concept C and D: the WebGL knot (started at once, with motion allowed) and the leaning glass cards of C.
import { runKnot } from './modern-c-gl';

export function initC() {
  const knot = document.querySelector<HTMLElement>('[data-knot]');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Where the knot should turn to, -1..1 on both axes (eased by springs in the WebGL loop, so it never jumps):
  // - mouse or pen anywhere on the page: towards the pointer, measured from the knot's centre; back to the idle sway
  //   to the rest pose when the pointer leaves the window or rests for 2 s;
  // - touch: a drag that starts on the knot turns it (touch-action: pan-y keeps vertical page scroll), springs back on release;
  // - phones without a permission prompt (Android Chrome): a little device tilt. iOS asks for permission, so not there.
  const ptr = { x: 0, y: 0 };
  const clamp = (v: number) => Math.max(-1, Math.min(1, v));
  if (knot && !calm) {
    let rest = 0, drag: { x: number; y: number; id: number } | null = null, tilt0: { b: number; g: number } | null = null;
    const home = () => { ptr.x = 0; ptr.y = 0; };
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = knot.getBoundingClientRect();
      ptr.x = clamp((e.clientX - (r.left + r.width / 2)) / (innerWidth * 0.45));
      ptr.y = clamp((e.clientY - (r.top + r.height / 2)) / (innerHeight * 0.45));
      clearTimeout(rest); rest = window.setTimeout(home, 2000);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') home(); });
    knot.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') return;
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    knot.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      ptr.x = clamp((e.clientX - drag.x) / 140);
      ptr.y = clamp((e.clientY - drag.y) / 140);
    });
    const up = (e: PointerEvent) => { if (drag && e.pointerId === drag.id) { drag = null; home(); } };
    knot.addEventListener('pointerup', up);
    knot.addEventListener('pointercancel', up);
    const D = (window as unknown as { DeviceOrientationEvent?: { requestPermission?: unknown } }).DeviceOrientationEvent;
    if (D && typeof D.requestPermission !== 'function' && matchMedia('(pointer: coarse)').matches) {
      addEventListener('deviceorientation', (e) => {
        if (drag || e.beta == null || e.gamma == null) return;
        tilt0 ??= { b: e.beta, g: e.gamma };
        ptr.x = clamp((e.gamma - tilt0.g) / 35) * 0.6;
        ptr.y = clamp((e.beta - tilt0.b) / 35) * 0.6;
        // the reference follows slowly, so a phone held still brings the knot back to its rest pose
        tilt0.b += (e.beta - tilt0.b) * 0.02; tilt0.g += (e.gamma - tilt0.g) * 0.02;
      });
    }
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
