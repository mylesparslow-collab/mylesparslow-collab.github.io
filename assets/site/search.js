/* Site search (see themed/site_search.py). Finds projects by name, description and tags
   as you type. Works in any layout that has a [data-site-search] box. */
(function () {
  'use strict';
  var box = document.querySelector('[data-site-search]');
  if (!box) return;
  var root = box.getAttribute('data-root') || '';
  var q = box.querySelector('.ssearch__q'), pop = box.querySelector('.ssearch__pop');
  var list = box.querySelector('.ssearch__list'), count = box.querySelector('.ssearch__n');
  var data = null, loading = null, hits = [], sel = -1;

  function load() {
    if (data) return Promise.resolve(data);
    if (!loading) loading = fetch(root + 'assets/site/search-index.json').then(function (r) { return r.json(); })
      .then(function (d) {
        d.forEach(function (p) {
          p._t = fold(p.t); p._s = fold(p.s); p._tags = fold(p.tags.join(' '));
          p._g = fold(p.g + ' ' + p.line + (p.tier === 'flagship' ? ' flagship' : '')); p._d = fold(p.d);
        });
        return (data = d);
      });
    return loading;
  }
  function fold(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'"); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mark(text, words) {
    var f = fold(text), spans = [];
    words.forEach(function (w) { var i = f.indexOf(w); while (i > -1) { spans.push([i, i + w.length]); i = f.indexOf(w, i + w.length); } });
    if (!spans.length) return esc(text);
    spans.sort(function (a, b) { return a[0] - b[0]; });
    var out = '', at = 0;
    spans.forEach(function (s) { if (s[0] < at) return; out += esc(text.slice(at, s[0])) + '<mark>' + esc(text.slice(s[0], s[1])) + '</mark>'; at = s[1]; });
    return out + esc(text.slice(at));
  }
  function snippet(text, w) {
    var i = fold(text).indexOf(w);
    if (i < 0) return '';
    var a = Math.max(0, i - 40);
    return (a ? '…' : '') + text.slice(a, i + 80) + (i + 80 < text.length ? '…' : '');
  }
  function score(p, words) {
    var total = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i], s = 0;
      if (p._t.indexOf(w) === 0 || p._t.indexOf(' ' + w) > -1) s = 10;
      else if (p._t.indexOf(w) > -1) s = 7;
      else if (p._tags.indexOf(w) > -1 || p._s.indexOf(w) > -1) s = 4;
      else if (p._g.indexOf(w) > -1) s = 3;
      else if (p._d.indexOf(w) > -1) s = 1;
      if (!s) return 0;
      total += s;
    }
    return total + (p.tier === 'flagship' ? 0.5 : 0);
  }
  function row(p, words, i) {
    var inTitle = words.every(function (w) { return p._t.indexOf(w) > -1 || p._s.indexOf(w) > -1 || p._tags.indexOf(w) > -1; });
    var why = inTitle ? '' : snippet(p.d, words.filter(function (w) { return p._d.indexOf(w) > -1; })[0] || '');
    var th = p.th ? '<img src="' + esc(root + p.th) + '" alt="" loading="lazy" decoding="async">' : esc(p.l);
    return '<li role="option" id="ss-o' + i + '" aria-selected="' + (i === sel) + '"><a href="' + esc(root + p.u) + '" style="--c:' + p.c + ';--f:' + p.f + '">' +
      '<span class="ssearch__th">' + th + '</span><span><span class="ssearch__t">' + mark(p.t, words) +
      '<span class="ssearch__ln"><b>' + esc(p.l) + '</b>' + esc(p.line) + '</span>' +
      (p.tier === 'flagship' ? '<span class="ssearch__fl">★ Flagship</span>' : '') + '</span>' +
      '<span class="ssearch__s">' + mark(p.s + (p.tags.length ? ' · ' + p.tags.join(' · ') : ''), words) + '</span>' +
      (why ? '<span class="ssearch__why">' + mark(why, words) + '</span>' : '') + '</span></a></li>';
  }
  function open(on) { pop.hidden = !on; q.setAttribute('aria-expanded', on ? 'true' : 'false'); }
  function run() {
    var v = q.value.trim();
    box.classList.toggle('is-typing', !!v);
    if (!v) { open(false); hits = []; return; }
    load().then(function (d) {
      if (q.value.trim() !== v) return;
      var words = fold(v).split(/\s+/).filter(Boolean);
      hits = d.map(function (p) { return [score(p, words), p]; }).filter(function (x) { return x[0] > 0; })
        .sort(function (a, b) { return b[0] - a[0] || a[1].t.localeCompare(b[1].t); }).map(function (x) { return x[1]; });
      sel = hits.length ? 0 : -1;
      count.textContent = hits.length ? hits.length + ' of ' + d.length + ' projects match' : 'No projects match “' + v + '”';
      list.innerHTML = hits.length ? hits.map(function (p, i) { return row(p, words, i); }).join('')
        : '<li class="ssearch__none">Try a shorter word, or one of: legal, games, Rust, cats, local AI.</li>';
      list.scrollTop = 0;
      q.setAttribute('aria-activedescendant', sel > -1 ? 'ss-o0' : '');
      open(true);
    }).catch(function () { count.textContent = 'Search is unavailable right now.'; list.innerHTML = ''; open(true); });
  }
  function move(d) {
    if (!hits.length) return;
    sel = (sel + d + hits.length) % hits.length;
    Array.prototype.forEach.call(list.children, function (li, i) { li.setAttribute('aria-selected', i === sel ? 'true' : 'false'); });
    var li = list.children[sel];
    if (li) { li.scrollIntoView({ block: 'nearest' }); q.setAttribute('aria-activedescendant', li.id); }
  }
  q.addEventListener('input', run);
  q.addEventListener('focus', function () { load(); if (q.value.trim()) run(); });
  q.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter') { var a = list.children[sel] && list.children[sel].querySelector('a'); if (a) { e.preventDefault(); a.click(); open(false); } }
    else if (e.key === 'Escape') { if (q.value) { q.value = ''; run(); } else q.blur(); }
  });
  list.addEventListener('click', function (e) { if (e.target.closest('a')) open(false); });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) open(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    e.preventDefault(); q.focus();
  });
})();
