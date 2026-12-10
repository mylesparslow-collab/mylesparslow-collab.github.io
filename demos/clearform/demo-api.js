// Answers the app's /api calls in the browser with Clearform's own engine (engine.js). Nothing leaves the page.
(function () {
  var P = 'demo:clearform:';
  var PIN = new Date('2026-12-09T12:00:00');
  var E = window.ClearformEngine;
  var realFetch = window.fetch.bind(window);
  function load() { try { return JSON.parse(localStorage.getItem(P + 'runs') || '{}'); } catch (e) { return {}; } }
  function save(r) { var all = load(); all[r.id] = r; localStorage.setItem(P + 'runs', JSON.stringify(all)); localStorage.setItem(P + 'latest', r.id); }
  function json(o, status) { return new Response(JSON.stringify(o), { status: status || 200, headers: { 'content-type': 'application/json' } }); }
  function isSample(text) { return (window.CLEARFORM_SAMPLES || []).some(function (s) { return s.text === text; }); }

  async function handle(url, init) {
    var method = ((init && init.method) || 'GET').toUpperCase();
    var path = url.replace(/^\.?\/?/, '').replace(/\?.*$/, '');
    if (method === 'GET' && path === 'api/checks') return json(E.checks());
    if (method === 'GET' && path === 'api/runs/latest') {
      var id = localStorage.getItem(P + 'latest'); var r = id && load()[id];
      return r ? json(r) : json({ error: 'not found' }, 404);
    }
    if (method === 'POST' && path === 'api/run') {
      var check, text;
      var body = init && init.body;
      if (body instanceof FormData) {
        check = body.get('check');
        var f = body.get('file');
        if (f && typeof f !== 'string') {
          if (!/\.txt$/i.test(f.name)) return json({ error: 'Unsupported file type. Use .txt.' }, 400);
          text = await f.text();
        } else text = body.get('text');
      } else { var j = JSON.parse(body || '{}'); check = j.check; text = j.text; }
      if (typeof text !== 'string') return json({ error: 'Send a file or some text.' }, 400);
      if (text.length > 200000) return json({ error: 'Text is too long (200,000 characters at most).' }, 413);
      if (!text.trim()) return json({ error: 'Nothing to check: the text is empty.' }, 400);
      var res = await E.runCheck(check, text, isSample(text) ? PIN : new Date());
      if (!res) return json({ error: 'Unknown check.' }, 404);
      save(res);
      return json(res);
    }
    var m = path.match(/^api\/runs\/([a-f0-9]+)(\/review|\/report\.md)?$/);
    if (m) {
      var run = load()[m[1]];
      if (!run) return json({ error: 'not found' }, 404);
      if (!m[2] && method === 'GET') return json(run);
      if (m[2] === '/review' && method === 'POST') {
        var b = JSON.parse((init && init.body) || '{}');
        try { E.applyReview(run, b, new Date()); } catch (e) { return json({ error: e.message }, e.status || 422); }
        save(run);
        return json(run);
      }
      if (m[2] === '/report.md' && method === 'GET') {
        var n = E.unreviewed(run);
        if (n) return json({ error: n + (n === 1 ? ' row still needs' : ' rows still need') + ' review' }, 409);
        return new Response(E.report(run), { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
      }
    }
    return json({ error: 'not found' }, 404);
  }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : input.url;
    if (/^\.?\/?api\//.test(url)) return handle(url, init);
    return realFetch(input, init);
  };

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-demo-reset]');
    if (!a) return;
    e.preventDefault();
    Object.keys(localStorage).filter(function (k) { return k.indexOf(P) === 0; }).forEach(function (k) { localStorage.removeItem(k); });
    location.reload();
  });
})();
