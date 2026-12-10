'use strict';
// Replaces window.fetch for api/... paths. Answers come from data/snapshot.json (frozen from the real server)
// and from the tool's own deterministic engine (engine.js: confirm rules, export, draft, practices reader).
// Decisions live in localStorage under "demo:judge-desk:". Nothing leaves the page.
(() => {
  const P = 'demo:judge-desk:';
  const realFetch = window.fetch.bind(window);
  const E = () => window.JDEngine;
  let snap = null;
  const load = () => (snap ||= realFetch('data/snapshot.json').then((r) => r.json()));
  const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
  const text = (body, headers = {}) => new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', ...headers } });
  const getD = (id) => { try { return JSON.parse(localStorage.getItem(P + 'dossier:' + id)); } catch { return null; } };
  const putD = (d) => localStorage.setItem(P + 'dossier:' + d.id, JSON.stringify(d));
  const refused = (e) => (e instanceof (E().Refused) ? json({ error: e.message, ...e.extra }, e.status) : json({ error: String(e && e.message || e) }, 500));
  const body = (init) => { try { return JSON.parse(init && init.body); } catch { return undefined; } };
  const newId = () => Date.now().toString(36) + Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => b.toString(16).padStart(2, '0')).join('');
  const localDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  async function route(path, init) {
    const s = await load();
    const method = ((init && init.method) || 'GET').toUpperCase();
    const [p, qs] = path.split('?');
    let m;
    if (method === 'GET') {
      if (p === 'api/status') return json(s.status);
      if (p === 'api/judges') return json(s.judges);
      if (p === 'api/grounds') return json(s.grounds);
      if (p === 'api/matters') return json(s.matters);
      if ((m = /^api\/matters\/([a-z0-9-]+)$/.exec(p))) return m[1] === s.matter.id ? json(s.matter) : json({ error: 'not found' }, 404);
      if ((m = /^api\/dossiers\/([a-z0-9]+)$/.exec(p))) { const d = getD(m[1]); return d ? json(d) : json({ error: 'not found' }, 404); }
      if ((m = /^api\/doc\/(courtlistener[a-z]+)\/(\d+)$/.exec(p))) {
        const r = await realFetch(`docs/${m[1]}-${m[2]}.txt`);
        return r.ok ? text(await r.text()) : json({ error: 'not found' }, 404);
      }
    } else if (method === 'POST') {
      const b = body(init);
      if (p === 'api/rules') {
        if (b && typeof b.text === 'string' && b.text.length) {
          const x = E().extractRequirements(b.text);
          return json({ source: { kind: 'text' }, requirements: x.requirements, notFound: x.notFound, sourceText: b.text });
        }
        if (b && typeof b.url === 'string') {
          const kpf = s.judges[0].rulesUrl;
          if (b.url.trim() === kpf) return json(await (await realFetch('data/rules-failla.json')).json());
        }
        return json({ error: 'Paste the practices text, or use the web address already filled in.' }, 422);
      }
      if (p === 'api/dossiers') {
        const ok = b && typeof b.judgeId === 'string' && Array.isArray(b.grounds) && b.grounds.length && b.grounds.length <= 10 && b.grounds.every((g) => typeof g === 'string' && g);
        if (!ok) return json({ error: 'invalid body' }, 422);
        const judge = s.judges.find((j) => j.id === b.judgeId);
        if (!judge) return json({ error: 'judge not in the roster' }, 404);
        if (b.matterId && b.matterId !== s.matter.id) return json({ error: 'matter not found' }, 404);
        const picked = b.grounds.map((g) => { const x = s.grounds.find((y) => y.id === g); return x ? x.id : null; });
        if (picked.includes(null)) return json({ error: `unknown ground: ${b.grounds[picked.indexOf(null)]}` }, 422);
        const t = JSON.parse(JSON.stringify(s.dossier));
        const rules = b.rules && typeof b.rules.sourceText === 'string' ? { source: b.rules.source, ...E().extractRequirements(b.rules.sourceText) } : undefined;
        const d = {
          id: newId(), createdAt: new Date().toISOString(), judge: t.judge, motion: 'mtd',
          ...(b.matterId ? { matterId: b.matterId } : {}),
          coverage: picked.flatMap((g) => t.coverage.filter((c) => c.ground === g)),
          arguments: picked.map((g) => t.arguments.find((a) => a.ground === g)),
          ...(rules ? { rules: { source: rules.source, requirements: rules.requirements, notFound: rules.notFound } } : {}),
          state: 'open',
        };
        putD(d);
        return json(d);
      }
      if ((m = /^api\/dossiers\/([a-z0-9]+)\/items\/(.+)$/.exec(p))) {
        const ok = b && typeof b.by === 'string' && b.by.trim() && b.by.trim().length <= 100 && (b.decision === 'confirm' || b.decision === 'reject') && (b.note === undefined || (typeof b.note === 'string' && b.note.length <= 2000));
        if (!ok) return json({ error: 'invalid body' }, 422);
        const d = getD(m[1]);
        if (!d) return json({ error: 'not found' }, 404);
        try { const item = E().confirmItem(d, decodeURIComponent(m[2]), { by: b.by.trim(), decision: b.decision, note: b.note }); putD(d); return json({ ...item, pending: E().pendingCount(d) }); }
        catch (e) { return refused(e); }
      }
      if ((m = /^api\/dossiers\/([a-z0-9]+)\/export$/.exec(p))) {
        const d = getD(m[1]);
        if (!d) return json({ error: 'not found' }, 404);
        try { return text(E().exportDossier(d), { 'content-type': 'text/markdown; charset=utf-8' }); } catch (e) { return refused(e); }
      }
      if ((m = /^api\/dossiers\/([a-z0-9]+)\/draft$/.exec(p))) {
        if (!b || typeof b.matterId !== 'string' || !b.matterId) return json({ error: 'invalid body' }, 422);
        const d = getD(m[1]);
        if (!d) return json({ error: 'not found' }, 404);
        if (b.matterId !== s.matter.id) return json({ error: 'matter or its judge not found' }, 404);
        const judge = s.judges.find((j) => j.id === s.matter.judgeId);
        if (s.matter.judgeId !== d.judge.id) return json({ error: `This matter is before ${judge.name}, but the dossier is for ${d.judge.name}.` }, 422);
        const draft = E().draftLetter({ matter: s.matter, judge, dossier: d, now: new Date(), argumentText: b.argumentText });
        return json({ kind: draft.kind, markdown: draft.markdown, checks: draft.checks, file: draft.fileName });
      }
    }
    return json({ error: 'not found' }, 404);
  }

  window.fetch = (input, init) => {
    const u = typeof input === 'string' ? input : (input && input.url) || '';
    const m = /^(?:\.\/|\/)?(api\/.*)$/.exec(u);
    return m ? route(m[1], init) : realFetch(input, init);
  };

  document.addEventListener('click', (e) => {
    if (!e.target.closest || !e.target.closest('[data-demo-reset]')) return;
    e.preventDefault();
    for (const k of Object.keys(localStorage)) if (k.startsWith(P)) localStorage.removeItem(k);
    location.reload();
  });
})();
