/* Got a Minute: a project's own page. Compare sliders, running a demo in the page, and the next stop on your tour. */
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

  /* where you came from, and what is next on that tour */
  var el = document.getElementById('gam-data');
  if (!el) return;
  var D = JSON.parse(el.textContent), s = null;
  try { s = JSON.parse(sessionStorage.getItem('gam') || 'null'); } catch (e) {}
  if (!s) return;
  var back = $('#back');
  if (back && s.hash) { back.href = '../' + s.hash; back.textContent = s.depth === 'all' ? 'All projects' : 'Back to the tour'; }
  var id = $('.case').dataset.id, t = D.tours[s.lens] || [], i = t.indexOf(id), nx = $('#tournext');
  if (nx && s.depth !== 'all' && i > -1 && i < t.length - 1) {
    nx.href = '../' + t[i + 1] + '/';
    var sp = document.createElement('span'); sp.textContent = 'Next on your tour';
    var b2 = document.createElement('b'); b2.textContent = D.titles[t[i + 1]];
    nx.appendChild(sp); nx.appendChild(b2); nx.hidden = false;
  }
})();
