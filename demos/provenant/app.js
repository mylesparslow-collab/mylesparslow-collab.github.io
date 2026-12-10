'use strict';
const $app = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDate = (d) => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ''); return m ? `${MONTHS[+m[2] - 1]} ${+m[3]}, ${m[1]}` : d || ''; };

// Bumped on every route change; a GET that resolves after the user has moved on is dropped,
// so a slow view can't overwrite the page the user is now looking at.
let ROUTE = 0;
async function api(path, method = 'GET', body) {
  const gen = ROUTE;
  const r = await fetch('api' + path, { method, headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (method === 'GET' && gen !== ROUTE) throw Object.assign(new Error('stale view'), { stale: true });
  if (!r.ok) { const e = new Error(j.error || `Request failed (${r.status})`); e.code = j.code; throw e; }
  return j;
}
let meta = null;
const getMeta = async () => (meta ??= await api('/meta'));

// ---------- shared bits ----------
const STATUS_LABEL = { verified: '✓ Verified', unverified: 'Unverified', failed: '✕ Failed', 'source-tampered': '✕ Source changed' };
const qChip = (s) => `<span class="chip ${s}">${STATUS_LABEL[s]}</span>`;
function statusChip(m) {
  if (m.status === 'approved') return `<span class="chip approved">Approved · ${esc(m.reviewer ?? m.latest?.approval?.reviewer)} · ${fmtDate(m.reviewedAt ?? m.latest?.approval?.at)}</span>`;
  if (m.status === 'blocked') return `<span class="chip blocked">✕ Blocked</span>`;
  return `<span class="chip draft">Draft</span>`;
}
function tally(q) {
  const parts = [];
  if (q.verified) parts.push(`<span class="ok">${q.verified} quote${q.verified === 1 ? '' : 's'} verified</span>`);
  if (q.unverified) parts.push(`<span class="warn">${q.unverified} unverified</span>`);
  if (q.failed) parts.push(`<span class="bad">✕ ${q.failed} failed</span>`);
  if (q['source-tampered']) parts.push(`<span class="bad">✕ ${q['source-tampered']} source changed</span>`);
  return parts.length ? parts.join(' · ') : 'no quotes';
}
const options = (list, any) => `<option value="">${any}</option>` + list.map((x) => `<option>${esc(x)}</option>`).join('');
const rosterOptions = (m, onlyApprovers) => `<option value="">Choose a person</option>` + m.roster.filter((p) => !onlyApprovers || p.canApprove).map((p) => `<option>${esc(p.name)}</option>`).join('');

// ---------- library ----------
async function library() {
  const m = await getMeta();
  $app.innerHTML = `<h1>Library</h1>
  <p class="sentence">I need a
    <select id="f-kind" aria-label="Kind of module"><option value="">any module</option><option value="clause">clause</option><option value="analysis">analysis</option></select>
    for <select id="f-area" aria-label="Practice area">${options(m.practiceAreas, 'any practice')}</select>
    in <select id="f-jur" aria-label="Jurisdiction">${options(m.jurisdictions, 'any jurisdiction')}</select>
    about <input type="text" id="f-q" placeholder="anything" aria-label="Search text"></p>
  <div id="results" class="rows" aria-live="polite"></div>`;
  const state = JSON.parse(sessionStorage.getItem('pv-filters') || '{}');
  for (const [k, id] of [['kind', 'f-kind'], ['area', 'f-area'], ['jur', 'f-jur'], ['q', 'f-q']]) if (state[k]) $('#' + id).value = state[k];
  let timer;
  const run = async () => {
    const f = { kind: $('#f-kind').value, area: $('#f-area').value, jur: $('#f-jur').value, q: $('#f-q').value.trim() };
    sessionStorage.setItem('pv-filters', JSON.stringify(f));
    const qs = new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString();
    const { modules } = await api('/modules' + (qs ? '?' + qs : ''));
    $('#results').innerHTML = modules.length ? modules.map((x) => `<a class="row" href="#/m/${encodeURIComponent(x.id)}">
      <div class="rt">${esc(x.title)}</div><div class="rs">${esc(x.summary)}</div>
      <div class="meta">${statusChip(x)}<span>${tally(x.quotes)}</span><span>${esc(x.kind)} · ${esc(x.practiceArea)} · ${esc(x.jurisdiction)}</span></div></a>`).join('') : '<div class="empty">Nothing matches. Loosen a filter.</div>';
  };
  $$('select', $app).forEach((s) => s.addEventListener('change', run));
  $('#f-q').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 200); });
  await run();
}

// ---------- module ----------
const openSections = new Set();
function clauseHtml(c) {
  const withPills = (t) => esc(t).replace(/\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g, '<span class="pill">$1</span>');
  const paras = (t) => t.split(/\n\s*\n/).filter((p) => p.trim()).map((p) => `<p>${withPills(p)}</p>`).join('');
  return paras(c.text) + c.fallbacks.map((f) => `<div class="fallback"><div class="when"><strong>Fallback: ${esc(f.label)}</strong> · use when ${esc(f.when)}</div>${paras(f.text)}</div>`).join('');
}
function ruleText(r) {
  if (r.all) return `all of (${r.all.map(ruleText).join('; ')})`;
  if (r.any) return `any of (${r.any.map(ruleText).join('; ')})`;
  if (r.not) return `not (${ruleText(r.not)})`;
  return r.op === 'truthy' ? `${r.fact} is yes` : `${r.fact} ${r.op} ${JSON.stringify(r.value)}`;
}
function analysisHtml(a) {
  return `<p><strong>${esc(a.question)}</strong></p>
  <p class="note">The answer is yes if ${a.answerIf === 'all' ? 'all' : 'any'} of these hold:</p>
  <ol class="crit">${a.criteria.map((c) => `<li>${esc(c.text)}${c.judgment ? '<span class="tag">attorney decides</span>' : ''}<div class="note mono">${esc(ruleText(c.rule))}</div></li>`).join('')}</ol>
  <div class="answers"><div><strong>Yes</strong><br>${esc(a.answers.yes)}</div><div><strong>No</strong><br>${esc(a.answers.no)}</div></div>
  ${a.steps.length ? `<h2>Steps</h2><ol>${a.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}`;
}
function sourcesHtml(v) {
  if (!v.authorities.length) return '<p class="note">No authorities cited.</p>';
  return v.authorities.map((a) => {
    const pending = !(a.quote || '').trim();
    return `<div class="auth ${pending ? 'pending' : ''}"><div class="inline">${qChip(a.quoteStatus)}<strong>${esc(a.pin)}</strong>
      ${a.sourceUrl ? `<a href="${esc(a.sourceUrl)}" target="_blank" rel="noopener">${esc(a.sourceTitle)}</a>` : esc(a.sourceTitle)}</div>
      <div>${esc(a.proposition)}</div>
      <blockquote>${pending ? 'Quote pending — capture source' : esc(a.quote)}</blockquote>
      <div class="note">${a.retrieved ? `Retrieved ${fmtDate(a.retrieved)} · ${a.method === 'person-capture' ? 'captured by a person' : a.method === 'claude-browser-capture' ? 'read by Claude in a browser, hash matched' : 'automated fetch'}` : 'No snapshot'}
        ${a.snapshotSha256 ? ` · <a href="sources/${encodeURIComponent(a.sourceId)}.txt" target="_blank">snapshot</a>` : ''}</div>
      ${a.quoteStatus !== 'verified' && a.sourceNote ? `<div class="${a.quoteStatus === 'unverified' ? 'warn' : 'bad'}">${esc(a.sourceNote)}</div>` : ''}</div>`;
  }).join('');
}
function versionsHtml(m) {
  const vs = [...m.versions].reverse();
  const opt = (sel) => m.versions.map((v) => `<option value="${v.v}" ${v.v === sel ? 'selected' : ''}>v${v.v}</option>`).join('');
  return `<ul class="vers">${vs.map((v) => `<li><strong>v${v.v}</strong> · ${fmtDate(v.createdAt)} · ${esc(v.author)} — ${esc(v.changeNote) || '<span class="note">no note</span>'}
      <div class="meta"><span class="mono">sha ${v.sha256.slice(0, 8)}</span>
      ${v.integrity === 'mismatch' ? '<span class="bad">✕ content does not match its hash; approval void</span>' : ''}
      ${v.approval && v.approvalIssue === null && v.integrity === 'ok' ? `<span class="ok">Approved by ${esc(v.approval.reviewer)} on ${fmtDate(v.approval.at)}${v.approval.note ? ' — ' + esc(v.approval.note) : ''}</span>` : '<span class="warn">Not approved</span>'}</div></li>`).join('')}</ul>
    ${m.versions.length > 1 ? `<div class="inline" style="margin-top:12px"><label>Compare <select id="d-a">${opt(m.versions.length - 1)}</select></label> with <select id="d-b">${opt(m.versions.length)}</select> <button class="quiet" id="d-go">Show changes</button></div><div id="d-out"></div>` : ''}`;
}
function testHtml(m, a) {
  return `<div id="t-stored" class="note">Loading stored tests…</div>
  <h2>Try your own facts</h2><form id="t-form" class="form">${a.facts.map((f) => `<label>${esc(f.label)}
    ${f.type === 'boolean' ? `<select data-fact="${esc(f.name)}" data-type="boolean"><option value="">Not known</option><option value="true">Yes</option><option value="false">No</option></select>`
      : f.type === 'choice' ? `<select data-fact="${esc(f.name)}" data-type="choice"><option value="">Not known</option>${(f.options || []).map((o) => `<option>${esc(o)}</option>`).join('')}</select>`
      : `<input type="text" data-fact="${esc(f.name)}" data-type="${esc(f.type)}">`}</label>`).join('')}
    <div><button type="submit">Run</button></div></form><div id="t-out"></div>`;
}
const editClauseParts = (c) => ({ text: c.text, rest: JSON.stringify({ variables: c.variables, fallbacks: c.fallbacks, authorities: c.authorities }, null, 2) });

async function moduleView(id) {
  const m = await api('/modules/' + encodeURIComponent(id));
  const meta = await getMeta();
  const l = m.latest;
  const sec = (key, title, body) => `<details data-key="${key}" ${openSections.has(key) ? 'open' : ''}><summary>${title}</summary><div class="sec">${body}</div></details>`;
  const edit = m.kind === 'clause'
    ? (() => { const p = editClauseParts(l.content); return `<label>Clause text (blank line between paragraphs; variables as {{name}})<textarea id="e-text" rows="10">${esc(p.text)}</textarea></label>
        <label>Variables, fallbacks and authorities (JSON)<textarea id="e-rest" class="mono" rows="12">${esc(p.rest)}</textarea></label>`; })()
    : `<label>Content (JSON)<textarea id="e-json" class="mono" rows="18">${esc(JSON.stringify(l.content, null, 2))}</textarea></label>`;
  $app.innerHTML = `<p class="note"><a href="#/">← Library</a></p>
  <h1>${esc(m.title)}</h1>
  <div class="statusline">${statusChip(m)}<span>${tally(m.quotes)}</span><span class="note">${esc(m.kind)} · ${esc(m.practiceArea)} · ${esc(m.jurisdiction)} · v${l.v} · <span class="mono">sha ${l.sha256.slice(0, 8)}</span></span></div>
  ${l.integrity === 'mismatch' ? '<p class="err">✕ This version’s content no longer matches its recorded hash, so any approval is void.</p>' : ''}
  <div class="content">${m.kind === 'clause' ? clauseHtml(l.content) : analysisHtml(l.content)}</div>
  ${sec('sources', 'Sources &amp; quote checks', sourcesHtml(l))}
  ${sec('versions', 'Reviews &amp; versions', versionsHtml(m))}
  ${m.kind === 'analysis' ? sec('test', 'Test', testHtml(m, l.content)) : ''}
  ${sec('edit', 'Edit', `<form id="e-form" class="form">${edit}
    <label>Author<select id="e-author">${rosterOptions(meta)}</select></label>
    <label>Change note<input type="text" id="e-note"></label>
    <p class="note">Saving creates version ${l.v + 1} and clears approval until someone else reviews it.</p>
    <div><button type="submit">Save as new version</button></div><div id="e-err" class="err"></div></form>`)}
  ${sec('approve', 'Approve', `<form id="a-form" class="form"><p class="note">Approving v${l.v}${l.approval && l.approvalIssue === null && l.integrity === 'ok' ? ' (already approved)' : ''}.</p>
    <label>Reviewer<select id="a-who">${rosterOptions(meta)}</select></label>
    <label>Note<input type="text" id="a-note"></label>
    <div><button type="submit">Approve version ${l.v}</button></div><div id="a-err" class="err" role="alert"></div></form>`)}
  ${sec('export', 'Export as Claude skill', `<button id="x-go">Export</button><div id="x-out" style="margin-top:12px"></div>`)}`;

  $$('details', $app).forEach((d) => d.addEventListener('toggle', () => (d.open ? openSections.add(d.dataset.key) : openSections.delete(d.dataset.key))));
  const err = (sel, e) => { $(sel).textContent = e ? `✕ ${e.message}` : ''; };

  const go = $('#d-go');
  if (go) go.onclick = async () => {
    const a = $('#d-a').value, b = $('#d-b').value;
    const d = await api(`/modules/${encodeURIComponent(id)}/diff?a=${a}&b=${b}`);
    const au = d.authorities;
    const authLines = [...au.added.map((x) => `Added: ${x.sourceId} ${x.pin}`), ...au.removed.map((x) => `Removed: ${x.sourceId} ${x.pin}`), ...au.changed.map((x) => `Changed: ${x.after.sourceId} ${x.after.pin}`)];
    $('#d-out').innerHTML = `<div class="diff">${d.text.map((s) => s.op === 'eq' ? esc(s.text) : s.op === 'ins' ? `<ins>${esc(s.text)}</ins>` : `<del>${esc(s.text)}</del>`).join(' ')}</div>
      <p class="note">Authorities: ${authLines.length ? authLines.map(esc).join(' · ') : 'no change'}</p>`;
  };

  if (m.kind === 'analysis') {
    api(`/modules/${encodeURIComponent(id)}/tests`).then(({ results }) => {
      $('#t-stored').outerHTML = results.length ? `<h2>Worked examples</h2><table><tr><th>Example</th><th>Answer</th></tr>${results.map((r) => `<tr><td>${esc(r.name)}</td><td>${esc({ yes: 'Yes', no: 'No', 'cannot-tell': 'Cannot tell' }[r.answer] || r.answer)}</td></tr>`).join('')}</table>` : '';
    }).catch(() => {});
    $('#t-form').onsubmit = async (ev) => {
      ev.preventDefault();
      const inputs = {};
      for (const el of $$('[data-fact]', $app)) {
        const v = el.value.trim(); if (v === '') continue;
        inputs[el.dataset.fact] = el.dataset.type === 'boolean' ? v === 'true' : el.dataset.type === 'number' ? Number(v) : v;
      }
      const r = await api(`/modules/${encodeURIComponent(id)}/test`, 'POST', { inputs });
      const label = { yes: 'Yes', no: 'No', 'cannot-tell': 'Cannot tell' }[r.answer];
      const names = Object.fromEntries(l.content.criteria.map((c) => [c.id, c.text]));
      $('#t-out').innerHTML = `<p style="font-size:20px"><strong>${label}</strong></p><table>${r.criteria.map((c) => `<tr><td>${esc(names[c.id] || c.id)}</td><td>${c.met === true ? '<span class="ok">✓ met</span>' : c.met === false ? '<span class="bad">✕ not met</span>' : `<span class="warn">missing: ${c.missingFacts.map(esc).join(', ')}</span>`}</td></tr>`).join('')}</table>`;
    };
  }

  $('#e-form').onsubmit = async (ev) => {
    ev.preventDefault(); err('#e-err');
    try {
      let content;
      try { content = m.kind === 'clause' ? { text: $('#e-text').value, ...JSON.parse($('#e-rest').value) } : JSON.parse($('#e-json').value); }
      catch { throw new Error('The JSON is not valid.'); }
      await api(`/modules/${encodeURIComponent(id)}/versions`, 'POST', { content, author: $('#e-author').value, changeNote: $('#e-note').value });
      openSections.add('versions');
      await moduleView(id);
    } catch (e) { err('#e-err', e); }
  };
  $('#a-form').onsubmit = async (ev) => {
    ev.preventDefault(); err('#a-err');
    try { await api(`/modules/${encodeURIComponent(id)}/approve`, 'POST', { v: l.v, reviewer: $('#a-who').value, note: $('#a-note').value }); await moduleView(id); }
    catch (e) { err('#a-err', e); }
  };
  $('#x-go').onclick = async () => {
    try {
      const r = await api('/export', 'POST', { moduleId: id });
      $('#x-out').innerHTML = `<p>Skill folder <span class="mono">${esc(r.path)}</span> is ready.</p><p class="${r.validation.ok ? 'ok' : 'bad'}">${r.validation.ok ? '✓' : '✕'} ${esc(r.validation.message)}</p>
        <p><button id="x-dl">Download SKILL.md</button></p><ul class="dl-list">${r.files.map((f, i) => `<li><a href="#" data-dl="${i}" class="mono">${esc(f)}</a></li>`).join('')}</ul>`;
      const save = (name, text) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = name; a.click(); URL.revokeObjectURL(a.href); };
      $('#x-dl').onclick = () => save('SKILL.md', r.contents['SKILL.md']);
      $$('[data-dl]', $('#x-out')).forEach((el) => { el.onclick = (ev) => { ev.preventDefault(); const f = r.files[+el.dataset.dl]; save(f.split('/').pop(), r.contents[f]); }; });
    } catch (e) { $('#x-out').innerHTML = `<p class="err">✕ ${esc(e.message)}</p>`; }
  };
}

// ---------- compose ----------
let draft = { title: '', items: [] };
let catalog = null;
async function compose() {
  const meta = await getMeta();
  void meta;
  catalog ??= (await api('/modules?kind=clause')).modules;
  const details = {};
  await Promise.all(draft.items.map(async (it) => { details[it.moduleId] = await api('/modules/' + encodeURIComponent(it.moduleId)); }));
  const render = () => {
    $app.innerHTML = `<h1>Draft a document</h1>
    <div class="form" style="margin-bottom:20px"><label>Title<input type="text" id="c-title" value="${esc(draft.title)}"></label>
      <label>Add a clause<select id="c-add"><option value="">Choose a clause</option>${catalog.map((c) => `<option value="${esc(c.id)}">${esc(c.title)}${c.status === 'approved' ? '' : ' (' + c.status + ')'}</option>`).join('')}</select></label></div>
    ${draft.items.map((it, i) => { const d = details[it.moduleId]; const c = d.latest.content; return `<div class="item" data-i="${i}"><h3>${esc(d.title)} ${statusChip(d)}</h3>
      ${c.variables.map((v) => `<label class="note">${esc(v.label)}<input type="text" data-var="${esc(v.name)}" placeholder="${esc(v.example)}" value="${esc(it.values[v.name] || '')}"></label>`).join('')}
      ${c.fallbacks.length ? `<label class="note">Version of the clause<select data-fb><option value="">Standard text</option>${c.fallbacks.map((f, j) => `<option value="${j}" ${it.fallback === j ? 'selected' : ''}>Fallback: ${esc(f.label)}</option>`).join('')}</select></label>` : ''}
      <div style="margin-top:8px"><button class="quiet" data-up>↑</button> <button class="quiet" data-down>↓</button> <button class="quiet" data-rm>Remove</button></div></div>`; }).join('')}
    <div><button id="c-build" ${draft.items.length ? '' : 'disabled'}>Build draft</button></div><div id="c-out"></div>`;
    $('#c-title').oninput = (e) => { draft.title = e.target.value; };
    $('#c-add').onchange = async (e) => { if (!e.target.value) return; draft.items.push({ moduleId: e.target.value, values: {}, fallback: undefined }); await compose(); };
    $$('.item', $app).forEach((el) => {
      const it = draft.items[+el.dataset.i];
      $$('[data-var]', el).forEach((inp) => inp.addEventListener('input', () => { it.values[inp.dataset.var] = inp.value; }));
      const fb = $('[data-fb]', el); if (fb) fb.onchange = () => { it.fallback = fb.value === '' ? undefined : Number(fb.value); };
      $('[data-rm]', el).onclick = () => { draft.items.splice(+el.dataset.i, 1); compose(); };
      $('[data-up]', el).onclick = () => { const i = +el.dataset.i; if (i > 0) { [draft.items[i - 1], draft.items[i]] = [draft.items[i], draft.items[i - 1]]; compose(); } };
      $('[data-down]', el).onclick = () => { const i = +el.dataset.i; if (i < draft.items.length - 1) { [draft.items[i + 1], draft.items[i]] = [draft.items[i], draft.items[i + 1]]; compose(); } };
    });
    $('#c-build').onclick = build;
  };
  const build = async () => {
    try {
      const r = await api('/compose', 'POST', { title: draft.title, items: draft.items });
      $('#c-out').innerHTML = `<h2>${esc(r.title || 'Untitled draft')}</h2>
      ${r.warnings.length ? `<div class="warnings"><strong>Check before using</strong><ul>${r.warnings.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></div>` : ''}
      <div class="draft-out">${r.paragraphs.map((p, i) => { const v = p.provenance; return `<p>${esc(p.text).replace(/\[\[MISSING: ([^\]]+)\]\]/g, '<span class="bad">[[MISSING: $1]]</span>')}<button class="pm" data-p="${i}" aria-expanded="false" aria-label="Provenance for paragraph ${i + 1}">¶${i + 1}</button></p>
        <div class="trail" id="trail-${i}" hidden><strong>${esc(v.title)}</strong> v${v.v}${v.fallback ? ` (fallback: ${esc(v.fallback)})` : ''} · <span class="mono">sha ${v.sha256.slice(0, 8)}</span><br>
        ${v.status === 'approved' ? `<span class="ok">Approved by ${esc(v.reviewer)} on ${fmtDate(v.reviewedAt)}</span>` : `<span class="warn">Not approved (${esc(v.status)})</span>`} · written by ${esc(v.author)}
        ${v.authorities.map((a) => `<div>${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.title)}</a>` : esc(a.title)}, ${esc(a.pin)} · retrieved ${fmtDate(a.retrieved)} · ${qChip(a.quoteStatus)}</div>`).join('')}</div>`; }).join('')}</div>
      <button id="c-dl" class="quiet">Download .md</button>`;
      $$('button.pm', $app).forEach((b) => { b.onclick = () => { const t = $('#trail-' + b.dataset.p); t.hidden = !t.hidden; b.setAttribute('aria-expanded', String(!t.hidden)); }; });
      $('#c-dl').onclick = () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([r.markdown], { type: 'text/markdown' }));
        a.download = (draft.title || 'draft').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.md';
        a.click(); URL.revokeObjectURL(a.href);
      };
    } catch (e) { $('#c-out').innerHTML = `<p class="err">✕ ${esc(e.message)}</p>`; }
  };
  render();
}

// ---------- router ----------
async function route() {
  ROUTE++;
  const h = location.hash || '#/';
  $$('nav a').forEach((a) => a.classList.toggle('on', (a.dataset.nav === 'compose') === h.startsWith('#/compose')));
  try {
    const m = /^#\/m\/(.+)$/.exec(h);
    if (m) await moduleView(decodeURIComponent(m[1]));
    else if (h.startsWith('#/compose')) await compose();
    else await library();
  } catch (e) { if (e.stale) return; $app.innerHTML = `<p class="err">✕ ${esc(e.message)}</p><p><a href="#/">Back to the library</a></p>`; }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
