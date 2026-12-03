/* Off the Shelf: a project's own page. Compare sliders, running a demo in the page, and a cat on the card. */
(function () {
  'use strict';
  var $ = function (s, p) { return (p || document).querySelector(s); };

  var barEl = document.querySelector('.bar');
  var fit = function () { document.documentElement.style.setProperty('--bar', barEl.offsetHeight + 'px'); };
  fit(); window.addEventListener('resize', fit);
  Array.prototype.forEach.call(document.querySelectorAll('.compare'), function (c) {
    var r = c.querySelector('input');
    if (!r) return;
    var set = function () { c.style.setProperty('--pos', r.value + '%'); };
    r.addEventListener('input', set); set();
  });

  /* a demo hosted on this site can run right here on a wide screen */
  var links = $('.body .links'), first = links && $('a[href*="/demos/"]', links);
  if (first && window.matchMedia('(min-width: 1000px)').matches) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'runhere'; btn.textContent = 'Run it on this page';
    first.insertAdjacentElement('afterend', btn);
    var stage = null;
    btn.addEventListener('click', function () {
      if (stage) { stage.remove(); stage = null; btn.textContent = 'Run it on this page'; return; }
      stage = document.createElement('div'); stage.className = 'stage';
      var bar = document.createElement('div'); bar.className = 'stage__bar';
      var b = document.createElement('b'); b.textContent = first.textContent;
      var a = document.createElement('a'); a.href = first.href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open in its own tab';
      var x = document.createElement('button'); x.type = 'button'; x.textContent = 'Close';
      x.addEventListener('click', function () { btn.click(); btn.focus(); });
      bar.appendChild(b); bar.appendChild(a); bar.appendChild(x);
      var f = document.createElement('iframe'); f.src = first.href; f.title = first.textContent; f.loading = 'lazy';
      stage.appendChild(bar); stage.appendChild(f);
      links.insertAdjacentElement('afterend', stage);
      btn.textContent = 'Close the demo';
      stage.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  }

  /* one of the cats sits on the card */
  var perch = document.querySelector('.perch');
  if (perch && window.qCat) {
    var keys = ['simba', 'skippy', 'newton'], id = document.querySelector('.case').dataset.id, n = 0;
    for (var i = 0; i < id.length; i++) n += id.charCodeAt(i);
    perch.innerHTML = window.qCat(keys[n % 3]);
    setInterval(function () { perch.classList.add('blink'); setTimeout(function () { perch.classList.remove('blink'); }, 150); }, 3400);
  }
})();
