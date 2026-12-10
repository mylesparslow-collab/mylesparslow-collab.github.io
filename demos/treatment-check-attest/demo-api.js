/* Answers /api/attest* from snapshot.json plus localStorage decisions. Rules come from the app's own attest.ts (attest-logic.js). */
(() => {
  const P = 'demo:treatment-check-attest:';
  const KEY = P + 'state';
  const realFetch = window.fetch.bind(window);
  const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
  const hex = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
  let att = null;
  const load = async () => {
    if (att) return att;
    att = await (await realFetch('./snapshot.json')).json();
    att.textSha256 = await hex(att.text);
    try {
      const st = JSON.parse(localStorage.getItem(KEY) || '{}');
      for (const r of att.rows) if (st.rows && st.rows[r.key]) r.decision = st.rows[r.key];
      if (st.signoff) att.signoff = st.signoff;
    } catch {}
    return att;
  };
  const save = () => {
    const rows = {};
    for (const r of att.rows) if (r.decision) rows[r.key] = r.decision;
    try { localStorage.setItem(KEY, JSON.stringify({ rows, signoff: att.signoff || null })); } catch {}
  };
  const refused = (e) => json({ error: e.message }, 409);
  window.fetch = async (input, init) => {
    const url = typeof input === 'string' ? input : input.url;
    if (!url.startsWith('/api/')) return realFetch(input, init);
    const a = await load();
    const body = init && init.body ? JSON.parse(init.body) : {};
    const m = /^\/api\/attest\/([a-z0-9]+)(?:\/(.*))?$/.exec(url);
    if (!m || m[1] !== a.id) return json({ error: 'not found' }, 404);
    const rest = m[2] || '';
    try {
      if (!rest && !init) return json(a);
      const d = /^rows\/([^/]+)\/decide$/.exec(rest);
      if (d && a.rows.some((r) => r.key === d[1])) { const row = TCAttest.decide(a, d[1], body); save(); return json(row); }
      if (rest === 'signoff') { TCAttest.signoff(a, body); save(); return json(a); }
    } catch (e) { return refused(e); }
    return json({ error: 'not found' }, 404);
  };
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-demo-reset]')) return;
    e.preventDefault();
    for (const k of Object.keys(localStorage)) if (k.startsWith(P)) localStorage.removeItem(k);
    location.reload();
  });
})();
