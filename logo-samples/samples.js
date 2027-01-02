// Samples page for the hero logo: fills every section with the six heroes of the template and runs the app's light
// (frontend/src/utils/brandMark.js: every 9 to 14 s, only while the page is visible, never with reduced motion).
(function () {
  // the homepage's own words (src/i18n/langs/en|fa/start.ts), nothing new
  var T = {
    en: { h: ['Ask your documents.', 'Keep them on your computer.'], cta: 'Download for Windows' },
    fa: { h: ['از اسنادتان بپرسید.', 'آن‌ها را روی رایانه‌تان نگه دارید.'], cta: 'دانلود برای ویندوز' },
  };
  var q = new URLSearchParams(location.search);
  var still = q.get('still') === '1';
  var only = q.get('only');
  var SHINY = { c: true, e: true };
  var EDGE = { a: true, b: true, c: true };

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  function mark(v) {
    var m = el('span', 'mark' + (EDGE[v] ? ' edge' : ''));
    m.setAttribute('role', 'img');
    m.setAttribute('aria-label', 'StarkLLM');
    if (SHINY[v]) { m.appendChild(el('span', 'glint')); m.appendChild(el('span', 'star')); }
    return m;
  }

  function art(v) {
    var a = el('div', 'art');
    if (v === 'a') {
      var l = el('div', 'lockup'); l.appendChild(mark(v));
      var w = el('span', 'word'); w.setAttribute('aria-hidden', 'true'); w.appendChild(document.createTextNode('Stark')); w.appendChild(el('em', '', 'LLM'));
      l.appendChild(w); a.appendChild(l);
    } else if (v === 'e') {
      var t = el('div', 'tile'); t.appendChild(mark(v)); a.appendChild(t);
    } else a.appendChild(mark(v));
    return a;
  }

  function fill(hero, v) {
    var t = T[hero.getAttribute('data-k')];
    hero.classList.add('v' + v);
    var inn = el('div', 'hero-in'), c = el('div', 'copy'), h = el('h3');
    h.appendChild(el('span', '', t.h[0])); h.appendChild(el('span', 'b', t.h[1]));
    c.appendChild(h); c.appendChild(el('span', 'btn', t.cta));
    inn.appendChild(c); inn.appendChild(art(v)); hero.appendChild(inn);
  }

  var tpl = document.getElementById('cells');
  document.querySelectorAll('section.v').forEach(function (s) {
    var v = s.getAttribute('data-v');
    var g = tpl.content.firstElementChild.cloneNode(true);
    g.querySelectorAll('.hero').forEach(function (h) { fill(h, v); });
    s.appendChild(g);
    if (only === v) s.classList.add('on');
  });
  if (only) document.body.classList.add('only');

  var marks = Array.prototype.slice.call(document.querySelectorAll('.vc .mark, .ve .mark'));
  if (still) { marks.forEach(function (m) { m.classList.add('still'); }); return; }

  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  function shine() {
    if (document.hidden || (calm && calm.matches)) return;
    marks.forEach(function (m) {
      m.classList.remove('shine'); void m.offsetWidth; m.classList.add('shine');
      var s = m.querySelector('.star');
      s.addEventListener('animationend', function () { m.classList.remove('shine'); }, { once: true });
    });
  }
  (function plan() { setTimeout(function () { shine(); plan(); }, Math.round(9000 + Math.random() * 5000)); })();
  document.getElementById('play').addEventListener('click', shine);
})();
