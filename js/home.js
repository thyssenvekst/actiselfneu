/* actiself v28 – Startseite: Bereichstafeln, Wochen der Spirale, Linien zeichnen */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Bereichstafeln: Klick, Fokus oder Hover öffnet eine Tafel */
  var panels = document.querySelectorAll('.x-panel');
  var open = function (p) {
    panels.forEach(function (x) {
      var on = x === p; x.classList.toggle('is-open', on);
      var b = x.querySelector('button'); if (b) b.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  };
  panels.forEach(function (p) {
    var b = p.querySelector('button');
    if (b) { b.addEventListener('click', function () { open(p); }); b.addEventListener('focus', function () { open(p); }); }
    p.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) open(p); });
  });
  /* Wochenliste hebt die passende Windung hervor */
  var plan = document.querySelector('.x-plan');
  if (plan) {
    plan.querySelectorAll('.x-weeks li').forEach(function (li) {
      var g = plan.querySelector('g.wk[data-w="' + li.dataset.w + '"]');
      var on = function (v) { li.classList.toggle('on', v); if (g) g.classList.toggle('on', v); };
      li.addEventListener('mouseenter', function () { on(true); });
      li.addEventListener('mouseleave', function () { on(false); });
    });
  }
  /* Spirallinien einmal zeichnen */
  var d = document.querySelectorAll('.x-draw');
  if (reduce || !('IntersectionObserver' in window)) { d.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .15 });
  d.forEach(function (e) { io.observe(e); });
})();
/* App-Tour: der Schritt im Blick wechselt den Screenshot (Desktop und Handy) */
(function () {
  var stage = document.querySelector('.x-tour-stage');
  var steps = document.querySelectorAll('.x-tour-step');
  if (!stage || !steps.length || !('IntersectionObserver' in window)) { steps.forEach(function (s) { s.classList.add('on'); }); return; }
  var shots = stage.querySelectorAll('.x-shot img');
  var set = function (s) {
    var i = +s.dataset.i;
    steps.forEach(function (x) { x.classList.toggle('on', x === s); });
    shots.forEach(function (img, k) { img.classList.toggle('on', k === i); });
  };
  set(steps[0]);
  var mobile = window.matchMedia('(max-width: 1020px)').matches;
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (e) { if (e.isIntersecting) set(e.target); });
  }, { rootMargin: mobile ? '-62% 0px -30% 0px' : '-45% 0px -45% 0px' });
  steps.forEach(function (s) { io.observe(s); });
})();
