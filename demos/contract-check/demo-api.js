// Answers the app's /api/... requests in the browser: the same deterministic engine the server uses (engine.js),
// plus the sample contracts shipped in ./samples. Nothing leaves the page.
(function () {
  const E = window.CCEngine;
  const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json' } });
  const realFetch = window.fetch.bind(window);

  async function readBody(init) {
    try { return JSON.parse(init && init.body); } catch (e) { return undefined; }
  }

  window.fetch = async function (input, init) {
    const url = typeof input === 'string' ? input : input.url;
    if (!url.startsWith('/api/')) return realFetch(input, init);
    const method = ((init && init.method) || 'GET').toUpperCase();
    const path = url.split('?')[0];

    if (method === 'GET' && path === '/api/health') return json({ ok: true, claude: false });

    if (method === 'GET' && path === '/api/samples') return realFetch('./samples/index.json');
    if (method === 'GET' && path.startsWith('/api/samples/')) {
      const id = decodeURIComponent(path.slice('/api/samples/'.length));
      if (!/^[a-z0-9-]+$/.test(id)) return json({ error: 'not found' }, 404);
      const r = await realFetch('./samples/' + id + '.json');
      return r.ok ? r : json({ error: 'not found' }, 404);
    }

    if (method === 'POST' && path === '/api/check') {
      const b = await readBody(init);
      if (!b || typeof b.text !== 'string' || b.text.length > E.MAX_TEXT) return json({ error: 'invalid body' }, 422);
      return json(E.checkText(b.text));
    }

    if (method === 'POST' && path === '/api/export') {
      const b = await readBody(init);
      if (!b || typeof b.text !== 'string' || typeof b.reviewer !== 'string' || !b.decisions) return json({ error: 'invalid body' }, 422);
      const r = E.buildExport({ text: b.text, name: b.name, reviewer: b.reviewer, decisions: b.decisions });
      if (r.ok) return json({ markdown: r.markdown, filename: r.filename });
      if (r.status === 409) return json({ error: r.error, undecided: r.undecided }, 409);
      return json({ error: r.error }, 400);
    }

    if (method === 'POST' && path === '/api/upload') {
      const f = init && init.body instanceof FormData ? init.body.get('file') : null;
      if (!(f instanceof File)) return json({ error: 'no file' }, 400);
      const ext = (f.name.match(/\.[^.]+$/) || [''])[0].toLowerCase();
      if (!['.txt', '.md', '.docx'].includes(ext)) return json({ error: 'Only .txt, .md and .docx files are supported.' }, 415);
      if (f.size > 5 * 1024 * 1024) return json({ error: 'File is larger than 5 MB.' }, 413);
      let text;
      if (ext === '.docx') {
        try { text = await E.docxText(await f.arrayBuffer()); } catch (e) { return json({ error: 'Could not read that .docx file.' }, 422); }
      } else text = await f.text();
      return json({ name: f.name, text });
    }

    return json({ error: 'not found' }, 404);
  };

  document.addEventListener('DOMContentLoaded', function () {
    var slot = document.querySelector('.demo-badge-reset');
    if (!slot) return;
    slot.innerHTML = '<a href="#" data-demo-reset>Reset</a>';
    slot.querySelector('a').addEventListener('click', function (e) {
      e.preventDefault();
      Object.keys(localStorage).filter(function (k) { return k.indexOf('demo:contract-check:') === 0; })
        .forEach(function (k) { localStorage.removeItem(k); });
      location.reload();
    });
  });
})();
