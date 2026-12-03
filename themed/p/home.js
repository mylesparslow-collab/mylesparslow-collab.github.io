/* Got a Minute: the homepage. One state (who you are, how long you have) decides what the page shows. */
(function () {
  'use strict';
  var D = JSON.parse(document.getElementById('gam-data').textContent);
  var root = document.documentElement;
  var $ = function (s, p) { return (p || document).querySelector(s); };
  var $$ = function (s, p) { return Array.prototype.slice.call((p || document).querySelectorAll(s)); };
  var barEl = document.querySelector('.bar');
  var fit = function () { document.documentElement.style.setProperty('--bar', barEl.offsetHeight + 'px'); };
  fit(); window.addEventListener('resize', fit);
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SLUG = { '30': '30s', '180': '3min', 'all': 'all' };
  var UNSLUG = { '30s': '30', '3min': '180', 'all': 'all' };

  /* old links: #vigilmark and friends used to be anchors on one page; each project now has its own page */
  var h = location.hash.slice(1);
  if (h && h.charAt(0) !== '/' && h !== 'hello' && h !== 'main') {
    if (D.cases.indexOf(h) > -1) { location.replace(h + '/'); return; }
    if (D.anchors[h]) { location.replace(D.anchors[h] + '/#' + h); return; }
    if (D.old[h]) { history.replaceState(null, '', '#/anyone/all/' + D.old[h]); }
  }

  var tour = $('#tour'), lensSel = $('#lens'), clock = $('#clock'), nudge = $('#nudge');
  var arts = {};
  $$('.x', tour).forEach(function (a) { arts[a.dataset.id] = a; });
  var rows = $$('.row'), areas = $$('.area'), q = $('#q');
  var state = { lens: 'anyone', depth: '30', areas: [], tier: false, demo: false };

  function read() {
    var m = location.hash.match(/^#\/([a-z]+)(?:\/(30s|3min|all))?(?:\/([a-z,]+))?/);
    if (!m) return false;
    if (D.lenses[m[1]]) state.lens = m[1];
    if (m[2]) state.depth = UNSLUG[m[2]];
    state.areas = m[3] ? m[3].split(',').filter(function (a) { return D.rooms[a]; }) : (m[2] === 'all' ? D.lenses[state.lens].areas.slice() : []);
    return true;
  }

  function filter() {
    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean), n = 0;
    rows.forEach(function (r) {
      var ok = (!state.areas.length || state.areas.indexOf(r.dataset.area) > -1) &&
        (!state.tier || r.dataset.tier === 'flagship') && (!state.demo || r.dataset.demo === '1') &&
        words.every(function (w) { return r.dataset.q.indexOf(w) > -1; });
      r.hidden = !ok; if (ok) n++;
    });
    areas.forEach(function (a) { a.hidden = !$('.row:not([hidden])', a); });
    $$('.chip[data-area]').forEach(function (c) {
      var a = c.dataset.area;
      c.setAttribute('aria-pressed', String(a ? state.areas.indexOf(a) > -1 : !state.areas.length));
    });
    $('.chip[data-flag="tier"]').setAttribute('aria-pressed', String(state.tier));
    $('.chip[data-flag="demo"]').setAttribute('aria-pressed', String(state.demo));
    $('#count').textContent = n === D.n ? '' : 'Showing ' + n + ' of ' + D.n;
    $('#none').hidden = n > 0;
  }

  var timer;
  function runClock() {
    nudge.hidden = true;
    clock.classList.remove('run');
    clearTimeout(timer);
    if (reduced || state.depth === 'all') return;
    var secs = +state.depth;
    void clock.offsetWidth;
    clock.style.animationDuration = secs + 's';
    clock.classList.add('run');
    timer = setTimeout(function () {
      if (state.depth === '30') { nudge.textContent = 'That was 30 seconds. Got 3 minutes?'; nudge.dataset.go = '180'; }
      else { nudge.textContent = 'That was 3 minutes. See all ' + D.n + '?'; nudge.dataset.go = 'all'; }
      nudge.hidden = false;
    }, secs * 1000);
  }

  function paint() {
    var L = D.lenses[state.lens];
    root.setAttribute('data-depth', state.depth);
    root.setAttribute('data-lens', state.lens);
    lensSel.value = state.lens;
    $('#d' + state.depth).checked = true;
    var ids = state.depth === '30' ? L.quick : L.tour;
    Object.keys(arts).forEach(function (id) { arts[id].hidden = ids.indexOf(id) < 0; });
    ids.forEach(function (id) { tour.appendChild(arts[id]); });
    $('#pitch').textContent = L.pitch;
    var s = state.depth === '30' ? L.secs[0] : L.secs[1];
    $('#time').textContent = state.depth === '30'
      ? 'That was about ' + s + ' seconds of reading.'
      : 'That was about ' + (s >= 90 ? (Math.round(s / 30) / 2) + ' minutes' : s + ' seconds') + ' of reading.';
    if (state.depth === 'all') filter();
    var hash = '#/' + state.lens + '/' + SLUG[state.depth] + (state.depth === 'all' && state.areas.length ? '/' + state.areas.join(',') : '');
    if (location.hash !== hash) history.replaceState(null, '', hash);
    try { sessionStorage.setItem('gam', JSON.stringify({ lens: state.lens, depth: SLUG[state.depth], hash: hash })); } catch (e) {}
    runClock();
  }

  function go(change, keepScroll) {
    var run = function () { change(); paint(); if (!keepScroll) window.scrollTo(0, 0); };
    if (document.startViewTransition && !reduced) document.startViewTransition(run); else run();
  }
  function setDepth(d) {
    go(function () {
      state.depth = d;
      if (d === 'all') state.areas = D.lenses[state.lens].areas.slice();
    });
  }

  $$('input[name="depth"]').forEach(function (r) {
    r.addEventListener('change', function () { if (r.checked) setDepth(r.value); });
  });
  lensSel.addEventListener('change', function () {
    go(function () { state.lens = lensSel.value; state.areas = D.lenses[state.lens].areas.slice(); });
  });
  nudge.addEventListener('click', function () { setDepth(nudge.dataset.go); });
  $$('[data-go]').forEach(function (b) { if (b !== nudge) b.addEventListener('click', function () { setDepth(b.dataset.go); }); });
  $$('[data-jump]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      go(function () { state.depth = 'all'; state.areas = [a.dataset.jump]; });
    });
  });
  $$('.chip[data-area]').forEach(function (c) {
    c.addEventListener('click', function () {
      var a = c.dataset.area, i = state.areas.indexOf(a);
      if (!a) state.areas = []; else if (i > -1) state.areas.splice(i, 1); else state.areas.push(a);
      paint();
    });
  });
  $$('.chip[data-flag]').forEach(function (c) {
    c.addEventListener('click', function () { state[c.dataset.flag] = !state[c.dataset.flag]; filter(); });
  });
  q.addEventListener('input', filter);
  $('#reset').addEventListener('click', function () { q.value = ''; state.areas = []; state.tier = state.demo = false; filter(); q.focus(); });

  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'radio')) return;
    if (e.key === '1') setDepth('30');
    else if (e.key === '2') setDepth('180');
    else if (e.key === '3') setDepth('all');
    else if (e.key === '/') { e.preventDefault(); if (state.depth !== 'all') { state.depth = 'all'; state.areas = []; paint(); } q.focus(); }
  });
  window.addEventListener('hashchange', function () { if (read()) paint(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) runClock(); });

  if (!read()) {
    try { var s = JSON.parse(sessionStorage.getItem('gam') || 'null'); if (s && D.lenses[s.lens]) state.lens = s.lens; } catch (e) {}
  }
  paint();
})();
