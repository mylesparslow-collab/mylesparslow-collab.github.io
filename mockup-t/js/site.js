(function () {
  // reveal: one fade and rise, once per element
  var els = document.querySelectorAll('[data-r]');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (e) { e.classList.add('in'); });
  } else {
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
  }

  // the tuning dial
  var tuner = document.querySelector('.tuner');
  var src = document.getElementById('stations');
  if (!tuner || !src) return;
  var data = JSON.parse(src.textContent);
  var range = tuner.querySelector('.tuner__range');
  var now = document.querySelector('.now');
  var code = now.querySelector('.now__code'), title = now.querySelector('.now__t'), sub = now.querySelector('.now__s');
  var img = now.querySelector('.now__img'), none = now.querySelector('.now__none'), link = now.querySelector('.now__link');
  var warm = {};
  function preload(i) {
    var s = data[i];
    if (!s || !s.picture || warm[s.picture]) return;
    warm[s.picture] = new Image();
    warm[s.picture].src = s.picture;
  }
  function tune() {
    var i = +range.value, s = data[i];
    tuner.style.setProperty('--p', i / 99);
    range.setAttribute('aria-valuetext', 'Station ' + s.number + ', ' + s.title);
    code.textContent = s.code;
    title.textContent = s.title;
    sub.textContent = s.sub;
    link.href = s.link;
    if (s.picture) {
      if (img.getAttribute('src') !== s.picture) img.src = s.picture;
      img.alt = 'Screenshot of ' + s.title;
      img.hidden = false; none.hidden = true;
    } else {
      img.hidden = true; none.hidden = false;
    }
    for (var k = 1; k <= 3; k++) { preload(i + k); preload(i - k); }
  }
  range.addEventListener('input', tune);
  // warm every picture once the dial is first touched, so a fast sweep does not wait on the network
  function warmAll() { data.forEach(function (s, i) { preload(i); }); }
  ['pointerdown', 'focus'].forEach(function (ev) { range.addEventListener(ev, warmAll, { once: true }); });
  tune();
})();
