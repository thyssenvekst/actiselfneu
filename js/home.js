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
