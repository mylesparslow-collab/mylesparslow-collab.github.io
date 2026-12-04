(function () {
  var els = document.querySelectorAll('[data-r]');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
  els.forEach(function (e) { io.observe(e); });
  // an in-page link must never land on something still waiting to appear
  addEventListener('hashchange', function () {
    var t = document.getElementById(location.hash.slice(1));
    if (t) t.querySelectorAll('[data-r]').forEach(function (e) { e.classList.add('in'); });
  });
})();
