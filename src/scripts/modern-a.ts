// Concept A: typing answer of the live window, the sticky story picture, the bento pointer glow.
export function initA() {
  // Live window: three questions in a row. The first one follows the CSS film of .a-win.play (answer typed at 4.3 s);
  // questions 2 and 3 come after calm pauses, each typing its answer and lighting up its line of the letter.
  // About 21 s in all, then "Play again" restarts from question 1. Without motion all three stand there statically.
  const win = document.querySelector<HTMLElement>('[data-awin]');
  const replay = document.querySelector<HTMLButtonElement>('[data-replay]');
  const qas = win ? Array.from(win.querySelectorAll<HTMLElement>('.a-qa')) : [];
  if (win && qas.length) {
    const lines = Array.from(win.querySelectorAll<HTMLElement>('.a-l'));
    const fields = Array.from(win.querySelectorAll<HTMLElement>('.a-fields li'));
    const texts = qas.map((q) => q.querySelector<HTMLElement>('[data-type]')!.textContent ?? '');
    let timers: number[] = [];
    const later = (ms: number, f: () => void) => { timers.push(window.setTimeout(f, ms)); };
    const hit = (line: number) => {
      lines.forEach((l, k) => l.classList.toggle('hit', k === line));
      fields.forEach((f, k) => f.classList.toggle('hit', k === line - 1));
    };
    // an answer before it types: empty, with its full text kept invisible (.a-rest) so the bubble has its final size
    const prep = (n: number) => {
      const p = qas[n].querySelector<HTMLElement>('[data-type]')!;
      const vis = document.createElement('span');
      const rest = document.createElement('span');
      rest.className = 'a-rest';
      rest.textContent = texts[n];
      p.replaceChildren(vis, rest);
      return [p, vis, rest] as const;
    };
    const type = (n: number, done: () => void) => {
      const [p, vis, rest] = prep(n);
      const full = texts[n];
      const chars = Array.from(full);
      let i = 0;
      const step = () => {
        i = Math.min(chars.length, i + 2);
        vis.textContent = chars.slice(0, i).join('');
        rest.textContent = chars.slice(i).join('');
        if (i < chars.length) later(30, step);
        else { p.textContent = full; done(); }
      };
      step();
    };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      qas.forEach((q, n) => { q.classList.remove('on', 'done'); q.querySelector<HTMLElement>('[data-type]')!.textContent = texts[n]; });
      hit(-1);
    };
    const ask = (n: number, at: number) => {
      later(at, () => { prep(n); qas[n].classList.add('on'); hit(Number(qas[n].dataset.line)); });
      later(at + 1300, () => type(n, () => {
        qas[n].classList.add('done');
        if (n + 1 < qas.length) ask(n + 1, 3600);
        else later(2600, () => { if (replay) replay.hidden = false; });
      }));
    };
    const run = (since: number) => {
      reset();
      // question 1: bubble at 3.8 s and answer at 4.2 s come from the CSS; typing starts at 4.3 s
      prep(0);
      later(Math.max(0, 3800 - since), () => hit(Number(qas[0].dataset.line)));
      later(Math.max(0, 4300 - since), () => type(0, () => { qas[0].classList.add('on', 'done'); if (qas.length > 1) ask(1, 3600); else if (replay) replay.hidden = false; }));
    };
    replay?.addEventListener('click', () => {
      replay.hidden = true;
      win.classList.remove('play');
      void win.offsetWidth;
      win.classList.add('play');
      run(0);
    });
    const start = () => run(performance.now() - Number(win.dataset.t0 || performance.now()));
    if (win.classList.contains('wait')) {
      // Concept D: the window sits below the hero; its film waits (paused at the first frame) until it is in view.
      const go = () => { win.classList.remove('wait'); win.dataset.t0 = String(performance.now()); start(); };
      if (!('IntersectionObserver' in window)) go();
      else {
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); go(); } }, { threshold: 0.45 });
        io.observe(win);
      }
    } else if (win.classList.contains('play')) start();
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
