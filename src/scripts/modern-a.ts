// Concept A: typing answer of the live window, the sticky story picture, the bento pointer glow.
export function initA() {
  // Hero: types the answer once the letter has been read (timing follows the CSS of .a-win.play), then offers replay.
  const win = document.querySelector<HTMLElement>('[data-awin]');
  const replay = document.querySelector<HTMLButtonElement>('[data-replay]');
  const p = win?.querySelector<HTMLElement>('[data-type]');
  if (win && p) {
    const full = p.textContent ?? '';
    let timer = 0;
    const type = (delay: number) => {
      clearTimeout(timer);
      p.innerHTML = '';
      const vis = document.createElement('span');
      const rest = document.createElement('span');
      rest.className = 'a-rest';
      rest.textContent = full;
      p.append(vis, rest);
      const chars = Array.from(full);
      let i = 0;
      const step = () => {
        i = Math.min(chars.length, i + 2);
        vis.textContent = chars.slice(0, i).join('');
        rest.textContent = chars.slice(i).join('');
        if (i < chars.length) timer = window.setTimeout(step, 26);
        else { p.textContent = full; if (replay) replay.hidden = false; }
      };
      timer = window.setTimeout(step, delay);
    };
    const run = () => {
      const t0 = Number(win.dataset.t0 || performance.now());
      type(Math.max(0, 4300 - (performance.now() - t0)));
      replay?.addEventListener('click', () => {
        replay.hidden = true;
        win.classList.remove('play');
        void win.offsetWidth;
        win.classList.add('play');
        type(4300);
      });
    };
    if (win.classList.contains('wait')) {
      // Concept D: the window sits below the hero; its film waits (paused at the first frame) until it is in view.
      const go = () => { win.classList.remove('wait'); win.dataset.t0 = String(performance.now()); run(); };
      if (!('IntersectionObserver' in window)) go();
      else {
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); go(); } }, { threshold: 0.45 });
        io.observe(win);
      }
    } else if (win.classList.contains('play')) run();
  }

  // Story: the picture on the sticky screen follows the step in the middle of the window.
  const screen = document.querySelector<HTMLElement>('.a-screen');
  if (screen && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) screen.dataset.on = (e.target as HTMLElement).dataset.step;
    }, { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('.a-step').forEach((s) => io.observe(s));
    screen.dataset.on = '0';
  }

  // Bento: a soft light follows the pointer (fine pointers only).
  const bento = document.querySelector<HTMLElement>('[data-glow]');
  if (bento && matchMedia('(pointer: fine)').matches) {
    bento.addEventListener('pointermove', (e) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('.a-tile');
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty('--x', `${e.clientX - r.left}px`);
      t.style.setProperty('--y', `${e.clientY - r.top}px`);
    });
  }
}
