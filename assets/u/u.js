/* Mockup U: the vault (search + area, legal-function and tier filters) and compare sliders on project pages. */
(function () {
  'use strict';
  Array.prototype.forEach.call(document.querySelectorAll('.compare'), function (c) {
    var r = c.querySelector('input');
    if (!r) return;
    var set = function () { c.style.setProperty('--pos', r.value + '%'); };
    r.addEventListener('input', set); set();
  });

  var dataEl = document.getElementById('v-data');
  if (!dataEl) return;
  var P = JSON.parse(dataEl.textContent), M = JSON.parse(document.getElementById('v-meta').textContent);
  var q = document.getElementById('vq'), grid = document.getElementById('v-grid'), count = document.getElementById('v-n');
  var elA = document.getElementById('v-area'), elF = document.getElementById('v-fn'), elT = document.getElementById('v-tier');
  var st = { a: '', fn: '', t: '', q: '' };
  var TIERS = [['sel', 'Selected work'], ['lab', 'Lab'], ['weekend', 'Weekend builds'], ['study', 'Studies']];
  var FNN = {}; M.fns.forEach(function (f) { FNN[f.k] = f.n; });

  function fold(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'"); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mark(text, words) {
    var out = esc(text);
    words.forEach(function (w) {
      if (w.length < 2) return;
      var re = new RegExp('(' + esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      out = out.replace(/(^|>)([^<]*)/g, function (m, a, b) { return a + b.replace(re, '<mark>$1</mark>'); });
    });
    return out;
  }
  P.forEach(function (p) {
    p._t = fold(p.t); p._s = fold(p.s + ' ' + p.k.join(' '));
    p._g = fold(p.g + ' ' + M.areas[p.a].n + ' ' + p.fn.map(function (k) { return FNN[k]; }).join(' ')); p._l = fold(p.l);
  });
  function score(p, words) {
    var s = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i], x = 0;
      if (p._t.indexOf(w) === 0 || p._t.indexOf(' ' + w) > -1) x = 10;
      else if (p._t.indexOf(w) > -1) x = 7;
      else if (p._s.indexOf(w) > -1) x = 4;
      else if (p._g.indexOf(w) > -1) x = 3;
      else if (p._l.indexOf(w) > -1) x = 1;
      if (!x) return 0;
      s += x;
    }
    return s;
  }
  var RANK = { one: 0, two: 1, lab: 2, weekend: 3, study: 4 };
  function tierOk(p) {
    if (!st.t) return true;
    if (st.t === 'sel') return p.tier === 'one' || p.tier === 'two';
    return p.tier === st.t;
  }
  function chip(key, label, n, on, area) {
    var a = area ? M.areas[key] : null;
    return '<button type="button" class="chip" data-k="' + key + '" aria-pressed="' + on + '"' +
      (a ? ' style="--c:' + a.c + ';--f:' + a.f + '"' : '') + '>' + (a ? '<span class="dot"></span>' : '') +
      esc(label) + (n != null ? ' <i>' + n + '</i>' : '') + '</button>';
  }
  function chips() {
    elA.innerHTML = Object.keys(M.areas).map(function (k) { return chip(k, M.areas[k].n, M.areas[k].count, st.a === k, true); }).join('');
    elF.hidden = st.a !== 'legal' && !st.fn;
    elF.innerHTML = M.fns.map(function (f) {
      var n = P.filter(function (p) { return p.fn.indexOf(f.k) > -1; }).length;
      return chip(f.k, f.n, n, st.fn === f.k);
    }).join('');
    elT.innerHTML = TIERS.map(function (t) { return chip(t[0], t[1], null, st.t === t[0]); }).join('');
  }
  function card(p, words) {
    var a = M.areas[p.a];
    var pic = p.th ? '<img src="' + esc(M.root) + esc(p.th) + '" alt="" loading="lazy" decoding="async">' : '';
    var meta = '<i class="a">' + esc(a.n) + '</i>' + (p.tier === 'one' ? '<i class="t1">★ Defining work</i>' : p.tier === 'two' ? '<i class="t1">Selected</i>' :
      p.tier === 'weekend' ? '<i>Weekend build</i>' : p.tier === 'study' ? '<i>Study</i>' : '');
    return '<a class="vc" href="work/' + esc(p.id) + '/" style="--c:' + a.c + ';--f:' + a.f + '"><span class="vc__pic">' + pic + '</span>' +
      '<b>' + mark(p.t, words) + '</b><span class="s">' + mark(p.s, words) + '</span><span class="m">' + meta + '</span></a>';
  }
  function draw() {
    chips();
    var words = fold(st.q.trim()).split(/\s+/).filter(Boolean);
    var L = P.filter(function (p) { return (!st.a || p.a === st.a) && (!st.fn || p.fn.indexOf(st.fn) > -1) && tierOk(p); });
    if (words.length) {
      L = L.map(function (p) { return [score(p, words), p]; }).filter(function (x) { return x[0] > 0; })
        .sort(function (x, y) { return y[0] - x[0] || RANK[x[1].tier] - RANK[y[1].tier]; }).map(function (x) { return x[1]; });
    } else {
      L = L.slice().sort(function (x, y) { return RANK[x.tier] - RANK[y.tier]; });
    }
    var what = [st.a && M.areas[st.a].n, st.fn && FNN[st.fn]].filter(Boolean).join(' · ');
    count.textContent = 'Showing ' + L.length + ' of ' + P.length + ' projects' + (what ? ' in ' + what : '') + (words.length ? ' matching “' + st.q.trim() + '”' : '');
    grid.innerHTML = L.length ? L.map(function (p) { return card(p, words); }).join('') :
      '<p class="vnone">Nothing matches. Try a shorter word, or clear a filter.</p>';
  }
  function toggle(key, val) { st[key] = st[key] === val ? '' : val; if (key === 'a' && st.a && st.a !== 'legal') st.fn = ''; draw(); }
  elA.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) toggle('a', b.dataset.k); });
  elF.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) toggle('fn', b.dataset.k); });
  elT.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) toggle('t', b.dataset.k); });
  q.addEventListener('input', function () { st.q = q.value; draw(); });
  q.addEventListener('keydown', function (e) { if (e.key === 'Escape') { q.value = ''; st.q = ''; draw(); } });
  Array.prototype.forEach.call(document.querySelectorAll('.fn'), function (b) {
    b.addEventListener('click', function () {
      st.a = ''; st.fn = b.dataset.fn; st.t = ''; st.q = ''; q.value = '';
      draw();
      document.getElementById('vault').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.metaKey || e.ctrlKey) return;
    var t = e.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA') return;
    e.preventDefault(); q.focus();
  });
  // Old links: /#<project-id> (Transit Map home) goes to that project's page;
  // ?area=<slug> (old area pages) opens the vault filtered to that area.
  var IDS = {}; P.forEach(function (p) { IDS[p.id] = 1; });
  var h = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/')[0];
  if (h && IDS[h]) { location.replace('work/' + h + '/'); return; }
  var area = (location.search.match(/[?&]area=([a-z]+)/) || [])[1];
  if (area && M.areas[area]) st.a = area;
  draw();
  if (area && M.areas[area]) document.getElementById('vault').scrollIntoView();
})();
