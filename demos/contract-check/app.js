// Contract Check UI. All findings come from the server's deterministic checks; the model is only asked
// when the person clicks "Ask Claude", and its answer never becomes a decision.

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const state = {
  text: '', name: '', report: null, secs: new Map(),
  decisions: {}, reviewer: '', judgments: [], claude: false, open: new Set(),
};

async function api(path, body, isForm = false) {
  const opts = body === undefined ? {} : {
    method: 'POST',
    headers: isForm ? undefined : { 'content-type': 'application/json' },
    body: isForm ? body : JSON.stringify(body),
  };
  const r = await fetch(path, opts);
  let j = null;
  try { j = await r.json(); } catch { /* not json */ }
  if (!r.ok) {
    const err = new Error((j && (j.error || j.message)) || `Request failed (${r.status})`);
    err.status = r.status; err.body = j;
    throw err;
  }
  return j;
}

/* ---------- labels ---------- */
function loc(id) {
  if (id === '*') return 'whole agreement';
  const s = state.secs.get(id);
  if (!s) return id;
  if (s.kind === 'section' || s.kind === 'subsection') return `§ ${s.id}`;
  if (s.kind === 'article') return `Art. ${s.id}`;
  return s.id;
}
const CHEV = '<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
// display only: drop markdown emphasis/heading marks; offsets are computed on the raw text first
const show = (t) => esc(t.replace(/\*\*|__/g, '').replace(/^#{1,6} /gm, ''));
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const EDGE_WORD = {
  notwithstanding: 'overrides', subject_to: 'controls', except_as: 'carves out of',
  precedence: 'takes precedence over', amends: 'amends', supersedes: 'supersedes',
};
const EDGE_TAG = {
  notwithstanding: '“notwithstanding”', subject_to: '“subject to”', except_as: '“except as provided in”',
  precedence: 'order of precedence', amends: 'amendment', supersedes: '“supersedes”',
};

/* ---------- ask ---------- */
async function loadSamples() {
  try {
    const list = await api('/api/samples');
    $('sampleList').innerHTML = list.map((s) =>
      `<li><button type="button" data-id="${esc(s.id)}">${esc(s.title)}<small>${esc(s.note || '')}</small></button></li>`).join('');
  } catch { $('sampleList').innerHTML = '<li class="none">No samples found</li>'; }
}
$('sampleList').addEventListener('click', async (e) => {
  const b = e.target.closest('button[data-id]');
  if (!b) return;
  b.closest('details').open = false;
  try {
    const s = await api(`/api/samples/${encodeURIComponent(b.dataset.id)}`);
    $('text').value = s.text;
    await runCheck(s.text, s.title);
  } catch (err) { say('askMsg', err.message, true); }
});

function say(id, msg, err = false) { const el = $(id); el.textContent = msg; el.classList.toggle('err', err); }

async function upload(file) {
  if (!file) return;
  say('askMsg', `Reading ${file.name}…`);
  const fd = new FormData();
  fd.append('file', file);
  try {
    const r = await api('/api/upload', fd, true);
    $('text').value = r.text;
    await runCheck(r.text, r.name || file.name);
  } catch (err) { say('askMsg', err.status === 415 ? 'Use a .docx, .txt or .md file.' : err.message, true); }
}
$('file').addEventListener('change', (e) => upload(e.target.files[0]));
const drop = $('drop');
['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('over')));
drop.addEventListener('drop', (e) => { e.preventDefault(); if (e.dataTransfer.files[0]) upload(e.dataTransfer.files[0]); });
$('go').addEventListener('click', () => runCheck($('text').value, 'Pasted contract'));
$('text').addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) $('go').click(); });

async function runCheck(text, name) {
  if (!text.trim()) { say('askMsg', 'Paste a contract first.', true); return; }
  say('askMsg', 'Checking…');
  $('go').disabled = true;
  try {
    const report = await api('/api/check', { text, name });
    state.text = text; state.name = name; state.report = report;
    state.secs = new Map(report.sections.map((s) => [s.id, s]));
    const saved = JSON.parse(localStorage.getItem(`demo:contract-check:${report.docHash}`) || '{}');
    state.decisions = saved.decisions || {};
    state.reviewer = saved.reviewer || localStorage.getItem('demo:contract-check:reviewer') || '';
    state.judgments = saved.judgments || [];
    state.open = new Set();
    say('askMsg', '');
    render();
  } catch (err) {
    say('askMsg', err.message, true);
  } finally { $('go').disabled = false; }
}
function persist() {
  const r = state.report;
  if (!r) return;
  localStorage.setItem(`demo:contract-check:${r.docHash}`, JSON.stringify({ decisions: state.decisions, reviewer: state.reviewer, judgments: state.judgments }));
  if (state.reviewer) localStorage.setItem('demo:contract-check:reviewer', state.reviewer);
}
$('again').addEventListener('click', () => { $('answer').hidden = true; $('ask').hidden = false; $('text').focus(); });

/* ---------- answer ---------- */
function render() {
  const r = state.report;
  $('ask').hidden = true; $('answer').hidden = false;
  $('docName').textContent = `${state.name} · ${r.stats.words.toLocaleString()} words`;
  const p = r.stats.problems, n = r.stats.notes;
  $('headline').innerHTML = p
    ? `<span class="n">${plural(p, 'problem', 'problems')}</span> to fix${n ? `<span class="soft"> and ${plural(n, 'thing', 'things')} worth a look.</span>` : '.'}`
    : n ? `No problems found.<span class="soft"> ${plural(n, 'thing', 'things')} worth a look.</span>`
      : `No problems found.<span class="soft"> These checks found nothing to look at.</span>`;
  const keys = [['Sections', r.stats.sections], ['Defined terms', r.stats.terms], ['Cross-references', r.stats.refs], ['Overrides', r.stats.edges]];
  $('keys').innerHTML = keys.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  renderFindings();
  renderGraph();
  renderTerms();
  $('limits').innerHTML = (r.limits || []).map((l) => `<li>${esc(l)}</li>`).join('');
  $('reviewer').value = state.reviewer;
  updateExport();
  window.scrollTo({ top: 0 });
}

function sortedFindings() {
  const f = [...state.report.findings];
  const pos = (x) => (x.evidence[0] ? x.evidence[0].start : 0);
  return f.sort((a, b) => (a.severity === b.severity ? pos(a) - pos(b) : a.severity === 'problem' ? -1 : 1));
}

const JUDGEABLE = new Set(['override-unsignposted', 'override-global', 'term-redefined', 'amount-inconsistent', 'date-inconsistent', 'amendment', 'xref-circular']);
function pairFor(f) {
  const ids = [...new Set([...(f.sections || []), ...f.evidence.map((e) => e.section)])].filter((id) => id && id !== '*' && state.secs.has(id));
  return ids.length >= 2 ? [ids[0], ids[1]] : null;
}

function renderFindings() {
  const list = sortedFindings();
  if (!list.length) { $('findings').innerHTML = '<li class="empty">No findings.</li>'; return; }
  $('findings').innerHTML = list.map((f) => findingHTML(f)).join('');
}

function findingHTML(f) {
  const d = state.decisions[f.id] || {};
  const open = state.open.has(f.id);
  const first = f.evidence[0];
  const statusBadge = d.status === 'confirmed' ? '<span class="badge ok">Confirmed</span>' : d.status === 'dismissed' ? '<span class="badge">Dismissed</span>' : '';
  const pair = JUDGEABLE.has(f.kind) ? pairFor(f) : null;
  const js = pair ? state.judgments.filter((j) => j.a === pair[0] && j.b === pair[1]) : [];
  return `<li class="finding ${d.status === 'dismissed' ? 'dismissed' : ''}" data-id="${esc(f.id)}">
    <button class="head" type="button" aria-expanded="${open}">
      ${CHEV}
      <span class="sev">${f.severity === 'problem' ? '<span class="badge bad">Problem</span>' : '<span class="badge warn">Worth a look</span>'}</span>
      <span class="ftitle">${esc(f.title)}</span>
      <span class="fmeta">${statusBadge}<span class="loc">${first ? esc(loc(first.section)) : ''}</span></span>
    </button>
    ${open ? `<div class="fbody">
      ${f.detail ? `<p class="detail">${esc(f.detail)}</p>` : ''}
      ${f.evidence.map((e) => `<div class="ev"><blockquote>${esc(e.quote)}</blockquote>
        <div class="where"><button class="secLink" type="button" data-sec="${esc(e.section)}">${esc(loc(e.section))}${state.secs.get(e.section)?.title ? ` · ${esc(state.secs.get(e.section).title)}` : ''}</button>
        <span class="loc">line ${lineOf(e.start)}</span></div></div>`).join('')}
      <div class="decide">
        <button type="button" class="btn confirm" data-act="confirmed" aria-pressed="${d.status === 'confirmed'}">Confirm</button>
        <button type="button" class="btn dismiss" data-act="dismissed" aria-pressed="${d.status === 'dismissed'}">Dismiss</button>
        <input type="text" data-note placeholder="Note (optional)" value="${esc(d.note || '')}">
      </div>
    </div>` : ''}
  </li>`;
}

function lineOf(pos) {
  let n = 1;
  for (let i = 0; i < pos && i < state.text.length; i++) if (state.text.charCodeAt(i) === 10) n++;
  return n;
}

function judgmentHTML(j) {
  if (j.error) return `<div class="judgment"><span class="badge warn">Claude could not answer</span><p class="says">${esc(j.error)}</p></div>`;
  const words = { conflict: 'these clauses conflict', no_conflict: 'these clauses do not conflict', unclear: 'it is unclear whether they conflict' }[j.verdict] || j.verdict;
  const ok = j.quoteAVerified && j.quoteBVerified;
  // Unverified quotes are never styled as the contract's words: no quotation, warn badge, shown as the model's claim.
  const q = (id, text, v) => `<div class="qhead"><span class="loc">${esc(loc(id))}</span>${v ? '<span class="badge ok">✓ verified</span>' : '<span class="badge warn">unverified</span>'}</div>
    ${v ? `<blockquote>${esc(text)}</blockquote>` : `<p class="says">Claude claimed this clause says: ${esc(text)}</p>`}`;
  return `<div class="judgment">
    <span class="badge ${ok ? '' : 'warn'}">Model suggestion · decides nothing</span>
    <p class="says"><strong>Claude says ${esc(words)}.</strong> ${esc(j.explanation || '')}</p>
    ${q(j.a, j.quoteA, j.quoteAVerified)}${q(j.b, j.quoteB, j.quoteBVerified)}
  </div>`;
}

$('findings').addEventListener('click', async (e) => {
  const li = e.target.closest('.finding');
  if (!li) return;
  const id = li.dataset.id;
  if (e.target.closest('button.head')) {
    state.open.has(id) ? state.open.delete(id) : state.open.add(id);
    rerenderFinding(id);
    return;
  }
  const sec = e.target.closest('[data-sec]');
  if (sec) { openClause(sec.dataset.sec); return; }
  const act = e.target.closest('[data-act]');
  if (act) {
    const cur = state.decisions[id] || {};
    state.decisions[id] = { ...cur, status: cur.status === act.dataset.act ? undefined : act.dataset.act };
    if (!state.decisions[id].status && !state.decisions[id].note) delete state.decisions[id];
    persist(); rerenderFinding(id); updateExport();
    return;
  }
  const jb = e.target.closest('[data-judge]');
  if (jb) { const [a, b] = jb.dataset.judge.split('|'); await askClaude(a, b, jb); rerenderFinding(id); }
});
$('findings').addEventListener('input', (e) => {
  if (!e.target.matches('[data-note]')) return;
  const id = e.target.closest('.finding').dataset.id;
  state.decisions[id] = { ...(state.decisions[id] || {}), note: e.target.value };
  persist();
});
function rerenderFinding(id) {
  const f = state.report.findings.find((x) => x.id === id);
  const li = $('findings').querySelector(`.finding[data-id="${CSS.escape(id)}"]`);
  if (f && li) li.outerHTML = findingHTML(f);
}

async function askClaude(a, b, btn) {
  const was = btn.textContent;
  btn.disabled = true; btn.textContent = 'Asking Claude… (up to two minutes)';
  let j;
  try { j = { a, b, ...(await api('/api/judge', { text: state.text, a, b })) }; }
  catch (err) { j = { a, b, error: err.message }; }
  btn.disabled = false; btn.textContent = was;
  state.judgments = state.judgments.filter((x) => !(x.a === a && x.b === b)).concat(j);
  persist();
  return j;
}

/* ---------- reconciled clause view ---------- */
function ancestors(id) {
  const out = [];
  let s = state.secs.get(id);
  while (s && s.parent) { out.push(s.parent); s = state.secs.get(s.parent); }
  return out;
}
function openClause(id) {
  const r = state.report;
  const s = state.secs.get(id);
  if (!s) return;
  const up = new Set(ancestors(id));
  const into = r.edges.filter((e) => e.loser === id || up.has(e.loser));
  const global = r.edges.filter((e) => e.loser === '*' && e.winner !== id);
  const outOf = r.edges.filter((e) => e.winner === id);
  const refsIn = r.refs.filter((x) => x.target === id && x.at.section !== id);

  // highlight evidence & override sentences that sit inside this clause
  const marks = [...r.edges.map((e) => e.at), ...r.findings.flatMap((f) => f.evidence)]
    .filter((sp) => sp.start >= s.start && sp.end <= s.end)
    .sort((a, b) => a.start - b.start);
  let html = '', p = s.start;
  for (const m of marks) {
    if (m.start < p) continue;
    html += show(state.text.slice(p, m.start)) + `<mark>${show(state.text.slice(m.start, m.end))}</mark>`;
    p = m.end;
  }
  html += show(state.text.slice(p, s.end));
  const long = s.end - s.start > 2400;

  const modHTML = (e, who, weak) => `<div class="mod ${weak ? 'weak' : ''}">
      <div class="how"><button class="secLink" type="button" data-sec="${esc(who)}">${esc(loc(who))}</button> ${esc(EDGE_WORD[e.kind] || e.kind)} ${e.loser === '*' ? 'the whole agreement' : e.loser === id ? 'this clause' : esc(loc(e.loser))} <span class="badge">${esc(EDGE_TAG[e.kind] || '')}</span></div>
      <blockquote>${esc(e.at.quote)}</blockquote>
    </div>`;

  $('clauseTitle').innerHTML = `<span class="loc">${esc(loc(id))}</span>${esc(s.title || '')}`;
  $('clauseBody').innerHTML = `
    <pre class="clause-text ${long ? 'long' : ''}">${html}</pre>
    <h4>What changes this clause</h4>
    ${into.length ? into.map((e) => modHTML(e, e.winner, false)).join('') : '<p class="none">No clause overrides, amends or controls it by name.</p>'}
    ${global.length ? `<h4>Clauses that override the whole agreement</h4>${global.map((e) => modHTML(e, e.winner, true)).join('')}` : ''}
    ${outOf.length ? `<h4>What this clause overrides</h4>${outOf.map((e) => `<div class="mod"><div class="how">${esc(EDGE_WORD[e.kind] || e.kind)} ${e.loser === '*' ? 'the whole agreement' : `<button class="secLink" type="button" data-sec="${esc(e.loser)}">${esc(loc(e.loser))}</button>`} <span class="badge">${esc(EDGE_TAG[e.kind] || '')}</span></div><blockquote>${esc(e.at.quote)}</blockquote></div>`).join('')}` : ''}
    ${refsIn.length ? `<h4>Clauses that point here</h4><p>${[...new Set(refsIn.map((x) => x.at.section))].map((sid) => `<button class="secLink" type="button" data-sec="${esc(sid)}">${esc(loc(sid))}</button>`).join(', ')}</p>` : ''}
  `;
  $('clause').hidden = false; $('scrim').hidden = false;
  $('clause').focus();
  $('clauseBody').scrollTop = 0;
  $('clause').dataset.id = id;
}
function closeClause() { $('clause').hidden = true; $('scrim').hidden = true; }
$('clauseClose').addEventListener('click', closeClause);
$('scrim').addEventListener('click', closeClause);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('clause').hidden) closeClause(); });
$('clauseBody').addEventListener('click', async (e) => {
  const sec = e.target.closest('[data-sec]');
  if (sec) { openClause(sec.dataset.sec); return; }
  const jb = e.target.closest('[data-judge]');
  if (jb) { const [a, b] = jb.dataset.judge.split('|'); await askClaude(a, b, jb); openClause($('clause').dataset.id); }
});
$('graph').addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-click]')) { e.preventDefault(); openClause(e.target.closest('[data-click]').dataset.sec); } });
$('graph').addEventListener('click', (e) => { const n = e.target.closest('[data-sec]'); if (n && n.dataset.sec !== '*') openClause(n.dataset.sec); });

/* ---------- override graph ---------- */
function renderGraph() {
  const edges = state.report.edges;
  $('edgeCount').textContent = edges.length;
  if (!edges.length) { $('graph').innerHTML = '<p class="none">No override, “subject to” or amendment language found.</p>'; return; }
  const nodes = [...new Set(edges.flatMap((e) => [e.winner, e.loser]))];
  const out = new Map(nodes.map((n) => [n, []]));
  edges.forEach((e) => out.get(e.winner).push(e.loser));
  const reach = (from, to) => { const seen = new Set([from]); const q = [from]; while (q.length) { const x = q.shift(); if (x === to) return true; for (const y of out.get(x) || []) if (!seen.has(y)) { seen.add(y); q.push(y); } } return false; };
  // rank = longest path from a source, ignoring edges that close a cycle
  const rank = new Map();
  const visit = (n, stack) => {
    if (rank.has(n)) return rank.get(n);
    stack.add(n);
    let r = 0;
    edges.filter((e) => e.loser === n && !stack.has(e.winner)).forEach((e) => { r = Math.max(r, visit(e.winner, stack) + 1); });
    stack.delete(n);
    rank.set(n, r);
    return r;
  };
  nodes.forEach((n) => visit(n, new Set()));
  const cols = new Map();
  nodes.forEach((n) => { const r = rank.get(n); if (!cols.has(r)) cols.set(r, []); cols.get(r).push(n); });
  const W = 118, H = 32, GX = 120, GY = 16, PAD = 12;
  const pos = new Map();
  [...cols.keys()].sort((a, b) => a - b).forEach((r) => {
    cols.get(r).sort((a, b) => (state.secs.get(a)?.start ?? -1) - (state.secs.get(b)?.start ?? -1))
      .forEach((n, i) => pos.set(n, { x: PAD + r * (W + GX), y: PAD + i * (H + GY) }));
  });
  const width = PAD * 2 + (Math.max(...cols.keys()) + 1) * (W + GX) - GX;
  const height = PAD * 2 + Math.max(...[...cols.values()].map((c) => c.length)) * (H + GY) - GY;
  const paths = edges.map((e) => {
    const a = pos.get(e.winner), b = pos.get(e.loser);
    const cyc = reach(e.loser, e.winner);
    let d;
    if (b.x > a.x) { const x1 = a.x + W, y1 = a.y + H / 2, x2 = b.x, y2 = b.y + H / 2, mx = (x1 + x2) / 2; d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2 - 4},${y2}`; }
    else { const x1 = a.x + W / 2, y1 = a.y + H, x2 = b.x + W / 2, y2 = b.y + H, dip = Math.max(y1, y2) + 26; d = `M${x1},${y1} C${x1},${dip} ${x2},${dip} ${x2},${y2 + 4}`; }
    return `<g class="edge ${cyc ? 'cycle' : ''}"><path d="${d}" marker-end="url(#arr${cyc ? 'r' : ''})"><title>${esc(loc(e.winner))} ${esc(EDGE_WORD[e.kind] || e.kind)} ${esc(loc(e.loser))}: ${esc(e.at.quote)}</title></path></g>`;
  }).join('');
  const boxes = nodes.map((n) => {
    const p = pos.get(n);
    const label = n === '*' ? 'Whole agreement' : loc(n);
    return `<g class="node ${n === '*' ? 'star' : ''}" data-sec="${esc(n)}" ${n === '*' ? '' : `data-click tabindex="0" role="button" aria-label="Open ${esc(loc(n))}" style="cursor:pointer"`}><rect x="${p.x}" y="${p.y}" width="${W}" height="${H}"></rect><text x="${p.x + W / 2}" y="${p.y + H / 2 + 4}" text-anchor="middle">${esc(label.length > 16 ? label.slice(0, 15) + '…' : label)}</text></g>`;
  }).join('');
  $('graph').innerHTML = `<p class="legend">Arrows run from the clause that wins to the clause it beats. Red arrows form a loop. Open a box to read the clause with everything that changes it.</p>
  <svg width="${width}" height="${height + 40}" role="img" aria-label="Override graph">
    <defs>
      <marker id="arr" class="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker>
      <marker id="arrr" class="cyc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker>
    </defs>${paths}${boxes}</svg>`;
}

/* ---------- terms ---------- */
function renderTerms() {
  const t = state.report.terms;
  $('termCount').textContent = t.length;
  if (!t.length) { $('terms').innerHTML = '<p class="none">No defined terms found.</p>'; return; }
  const rows = [...t].sort((a, b) => a.term.localeCompare(b.term)).map((x) => `<tr>
    <td>${esc(x.term)}</td>
    <td>${x.defs.map((d) => `<button class="secLink" type="button" data-sec="${esc(d.section)}">${esc(loc(d.section))}</button>`).join(', ')}</td>
    <td class="num">${x.uses.length}</td></tr>`).join('');
  $('terms').innerHTML = `<table class="terms"><thead><tr><th>Term</th><th>Defined in</th><th>Uses</th></tr></thead><tbody>${rows}</tbody></table>`;
}
$('terms').addEventListener('click', (e) => { const b = e.target.closest('[data-sec]'); if (b) openClause(b.dataset.sec); });

/* ---------- sign-off & export ---------- */
function updateExport() {
  const f = state.report.findings;
  const decided = f.filter((x) => state.decisions[x.id]?.status).length;
  $('decidedCount').textContent = `${decided}/${f.length} decided`;
  const ready = decided === f.length && state.reviewer.trim();
  $('export').disabled = !ready;
  say('exportMsg', decided < f.length ? `Confirm or dismiss every finding first (${f.length - decided} left).` : state.reviewer.trim() ? '' : 'Add your name to sign off.');
}
$('reviewer').addEventListener('input', (e) => { state.reviewer = e.target.value; persist(); updateExport(); });
$('export').addEventListener('click', async () => {
  const decisions = {};
  for (const [k, v] of Object.entries(state.decisions)) if (v.status) decisions[k] = { status: v.status, ...(v.note ? { note: v.note } : {}) };
  const judgments = state.judgments.filter((j) => !j.error).map(({ a, b, verdict, quoteA, quoteB, explanation }) => ({ a, b, verdict, quoteA, quoteB, explanation }));
  try {
    const r = await api('/api/export', { text: state.text, name: state.name, reviewer: state.reviewer.trim(), decisions, judgments });
    const url = URL.createObjectURL(new Blob([r.markdown], { type: 'text/markdown' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: r.filename || 'contract-check-report.md' });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    say('exportMsg', `Saved ${r.filename}.`);
  } catch (err) {
    say('exportMsg', err.status === 409 ? `Server says ${err.body?.undecided?.length ?? 'some'} findings are still undecided.` : err.message, true);
  }
});

/* ---------- boot ---------- */
loadSamples();
api('/api/health').then((h) => { state.claude = !!h.claude; }).catch(() => {});
