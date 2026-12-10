'use strict';
// All corpus / rules / matter text is inserted with textContent. No innerHTML anywhere.
const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') n.className = v;
    else if (k === 'text') n.textContent = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== false) n.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids) if (c) n.append(c);
  return n;
};
const api = async (path, opts) => {
  const r = await fetch(path, opts && opts.body ? { method: 'POST', headers: { 'content-type': 'application/json' }, ...opts, body: JSON.stringify(opts.body) } : opts);
  const ct = r.headers.get('content-type') || '';
  const body = ct.includes('json') ? await r.json() : await r.text();
  return { ok: r.ok, status: r.status, body };
};

const S = { judges: [], grounds: [], matter: null, dossier: null, rules: null, picked: new Set(['plausibility']), open: new Set() };
// A quote in quotation marks means "checked by code". Anything unchecked is shown plainly, muted, and labelled.
function quoteNode(text, verified, note) {
  const d = el('div', { class: verified ? 'quote' : 'quote unv' });
  if (verified) d.append(`\u201c${text}\u201d `, el('span', { class: 'tag ok', text: note || '✓ verified against the source' }));
  else d.append(text, ' ', el('span', { class: 'tag warn', text: 'Unverified, not the court\'s words' }));
  return d;
}
const safeHref = (u) => (/^https?:\/\//i.test(u || '') ? u : null);
const link = (u, text) => (safeHref(u) ? el('a', { href: safeHref(u), target: '_blank', rel: 'noopener noreferrer', text }) : el('span', { text }));

const LABELS = { granted: 'granted', denied: 'denied', 'granted-in-part': 'granted in part', 'not-found': 'read the order' };
const TYPES = { 'premotion-required': 'Pre-motion letter', 'letter-limit': 'Letter limit', 'response-days': 'Opposition letter due', 'mtd-exchange': 'Motion to dismiss exchange', 'stays-answer': 'Stays time to answer', 'memo-limit': 'Memorandum limit', 'courtesy-copy': 'Courtesy copy', hearing: 'Hearing', 'meet-and-confer': 'Conference of counsel', 'brief-limit': 'Page limits' };

function valueText(r) {
  const v = r.value;
  const note = r.note ? ` (${r.note})` : '';
  if (r.type === 'premotion-required') return (v === 'not-required' ? 'not required' : 'required') + note;
  if (r.type === 'hearing' && v && typeof v === 'object' && 'day' in v) return `${v.day}s${v.time ? ` at ${v.time}` : ''}`;
  if (r.type === 'meet-and-confer') return v && typeof v === 'object' && 'n' in v ? `conference at least ${v.n} days before filing` : 'conference required before filing';
  if (r.type === 'brief-limit' && v && typeof v === 'object' && 'opening' in v) return `opening ${v.opening.n}, opposition ${v.opposition.n}, reply ${v.reply.n} ${v.opening.unit}`;
  if (v && typeof v === 'object' && 'n' in v) return `${Number(v.n).toLocaleString()} ${v.unit}${r.scope === 'first-exchange' ? ' (first exchange)' : r.scope === 'notice-days' ? ' notice before the hearing' : ''}`;
  if (v === true) return 'yes';
  if (v === 'two-exchanges') return 'two sets of letters';
  return String(v);
}

async function init() {
  const [j, g, st] = await Promise.all([api('api/judges'), api('api/grounds'), api('api/status')]);
  S.judges = j.body; S.grounds = g.body;
  const sel = $('judge');
  for (const x of S.judges) sel.append(el('option', { value: x.id, text: `${x.name} (${x.initials})` }));
  sel.value = 'KPF';
  renderGrounds();
  $('who').value = localStorage.getItem('demo:judge-desk:name') || '';
  $('who').addEventListener('input', () => localStorage.setItem('demo:judge-desk:name', $('who').value));
  $('status').textContent = `Source: snapshot of a local corpus of court opinions (about 5% of CourtListener). Sample judge: ${S.judges.map((x) => x.name).join(', ')}.`;
  sel.addEventListener('change', () => { S.rules = null; $('requirements').replaceChildren(); $('rulesUrl').value = (S.judges.find((x) => x.id === sel.value) || {}).rulesUrl || ''; });
  $('rulesUrl').value = (S.judges.find((x) => x.id === sel.value) || {}).rulesUrl || '';
}

function renderGrounds() {
  const box = $('groundsList');
  box.replaceChildren();
  for (const g of S.grounds) {
    const cb = el('input', { type: 'checkbox', value: g.id });
    cb.checked = S.picked.has(g.id);
    cb.addEventListener('change', () => { cb.checked ? S.picked.add(g.id) : S.picked.delete(g.id); groundsSummary(); });
    box.append(el('label', {}, cb, ' ', `${g.title} (${g.rule})`));
  }
  groundsSummary();
}
function groundsSummary() {
  const names = S.grounds.filter((g) => S.picked.has(g.id)).map((g) => g.title.split(':')[0].toLowerCase());
  $('groundsSummary').textContent = names.length ? names.join(' + ') : 'pick grounds';
}

async function fillMatters() {
  const pick = $('matterPick');
  if (!S.matters) { const m = await api('api/matters'); S.matters = m.ok ? m.body : []; }
  pick.replaceChildren();
  for (const m of S.matters.filter((x) => x.judgeId === $('judge').value)) pick.append(el('option', { value: m.id, text: m.caption }));
  pick.hidden = !pick.options.length;
  $('useMatter').hidden = !pick.options.length;
}
$('judge').addEventListener('change', fillMatters);

$('useMatter').addEventListener('click', (e) => {
  e.preventDefault();
  // Build waits on this, so a quick Build click never uses the grounds from before the matter loaded.
  S.matterLoading = useMatter($('matterPick').value).finally(() => { S.matterLoading = null; });
});

async function useMatter(id) {
  const r = await api(`api/matters/${id}`);
  if (!r.ok) return;
  S.matter = r.body;
  $('judge').value = S.matter.judgeId;
  S.picked = new Set(S.matter.grounds);
  renderGrounds();
  $('matterNote').textContent = `${S.matter.caption}, No. ${S.matter.caseNo} (FICTIONAL)`;
  const t = $('threads');
  t.replaceChildren();
  for (const th of S.matter.threads) t.append(el('pre', { class: 'thread', text: th.markdown }));
  const j = S.judges.find((x) => x.id === S.matter.judgeId);
  $('rulesUrl').value = (j && j.rulesUrl) || '';
}

$('build').addEventListener('click', async () => {
  if (S.matterLoading) await S.matterLoading;
  const grounds = [...S.picked];
  if (!grounds.length) { show('Pick at least one ground.'); return; }
  $('build').disabled = true;
  $('build').textContent = 'Building…';
  show('');
  const body = { judgeId: $('judge').value, grounds, ...(S.matter ? { matterId: S.matter.id } : {}), ...(S.rules ? { rules: S.rules } : {}) };
  const r = await api('api/dossiers', { body });
  $('build').disabled = false;
  $('build').textContent = 'Build dossier';
  if (!r.ok) { show(`Could not build the dossier: ${r.body.error || r.status}`); return; }
  S.dossier = r.body;
  $('secDossier').open = true;
  render();
});

function show(msg) { $('answer').hidden = false; $('buildMsg').textContent = msg; }

function render() {
  const d = S.dossier;
  $('answer').hidden = false;
  const rulings = new Map();
  for (const a of d.arguments) for (const i of a.items) if (i.kind === 'judge-ruling') rulings.set(i.key.replace(/^r-[a-z0-9]+-/, ''), i);
  const count = { granted: 0, denied: 0, 'granted-in-part': 0, 'not-found': 0 };
  for (const i of rulings.values()) count[i.disposition ? i.disposition.label : 'not-found']++;
  const big = $('bigLine');
  big.replaceChildren(el('span', { class: 'num', text: String(rulings.size) }), ` ${rulings.size === 1 ? 'ruling' : 'rulings'}`);
  const stats = $('stats');
  stats.replaceChildren();
  for (const [k, label] of [['granted', 'granted'], ['denied', 'denied'], ['granted-in-part', 'in part'], ['not-found', 'read the order']]) {
    if (count[k]) stats.append(el('span', { class: `chip ${k}`, text: `${count[k]} ${label}` }));
  }
  const sources = [...new Set(d.coverage.filter((c) => !c.error).map((c) => c.source))];
  const limits = [...new Set(d.coverage.flatMap((c) => c.limits))];
  $('srcLine').textContent = `By Judge ${d.judge.name.split(' ').pop()}, found in ${sources.join(' and ') || 'no source that could be reached'}.${limits.length ? ` Limits: ${limits.map((l) => l.replace(/\.$/, "")).join("; ")}.` : ''}`;
  const rules = d.rules || S.rules;
  const pm = rules && rules.requirements.find((r) => r.type === 'premotion-required');
  const lim = rules && rules.requirements.find((r) => r.type === 'letter-limit' && !r.scope);
  const mc = rules && rules.requirements.find((r) => r.type === 'meet-and-confer' && r.verified);
  $('midLine').textContent = pm
    ? `Pre-motion letter: ${valueText(pm)}${lim ? `, ${valueText(lim)} max` : ''}`
    : mc
      ? 'Before filing: conference of counsel required (Judge\'s practices, below)'
      : rules
        ? 'No pre-motion rule for a motion to dismiss found in the practices loaded; read them yourself'
        : "Pre-motion rules: add the judge's practices (Judge's practices, below)";
  const cov = $('coverage');
  cov.replaceChildren();
  for (const c of d.coverage) cov.append(el('p', { text: `${groundTitle(c.ground)}: ${c.covered} [${c.source}]${c.error ? ` (${c.error})` : ''}` }));
  renderDossier();
  renderArgEdit();
}
const groundTitle = (id) => (S.grounds.find((g) => g.id === id) || { title: id }).title;

function renderDossier() {
  const d = S.dossier;
  const box = $('dossier');
  box.replaceChildren();
  for (const a of d.arguments) {
    const pend = a.items.filter((i) => i.status === 'pending').length;
    const list = el('div', { class: 'items' });
    const nodes = a.items.map((i) => itemNode(i, () => syncToggle()));
    for (const n of nodes) list.append(n.node);
    const toggle = el('button', { type: 'button', class: 'ghost' });
    const syncToggle = () => { toggle.textContent = a.items.every((i) => S.open.has(i.key)) ? 'Collapse all' : 'Expand all'; };
    toggle.addEventListener('click', () => {
      const all = !a.items.every((i) => S.open.has(i.key));
      nodes.forEach((n) => n.set(all));
      syncToggle();
    });
    syncToggle();
    const sec = el('div', { class: 'arg' },
      el('div', { class: 'arghead' }, el('h3', { text: a.title }), el('span', { class: 'small pend', text: `${pend} pending` }), toggle),
      el('p', { class: 'small', text: `${a.rule}. ${a.argument}` }),
      list);
    box.append(sec);
  }
  const pending = d.arguments.flatMap((a) => a.items).filter((i) => i.status === 'pending').length;
  const b = $('export');
  b.disabled = pending > 0;
  b.textContent = pending > 0 ? `Export (${pending} pending)` : 'Export';
  $('exportMsg').textContent = pending > 0 ? 'Export opens when every item is confirmed or rejected by a named person.' : '';
}

function itemNode(i, onChange) {
  const checked = !!i.quote && i.quoteVerified && i.sourceAvailable;
  const detail = el('div', { class: 'detail', id: `d-${i.key}` });
  const detailHead = el('div', { class: 'head' });
  if (i.cite) detailHead.append(el('span', { class: 'small', text: i.cite }));
  if (i.localUrl && i.localUrl.startsWith('docs/')) detailHead.append(el('a', { href: i.localUrl, target: '_blank', rel: 'noopener', text: 'local copy' }));
  if (detailHead.childNodes.length) detail.append(detailHead);
  if (i.urlLabel && i.urlLabel !== 'CourtListener opinion') detail.append(el('div', { class: 'small', text: i.urlLabel }));
  if (!i.sourceAvailable) detail.append(el('div', { class: 'small bad', text: 'Source text not available locally — quote not verified' }));
  if (i.quote) detail.append(quoteNode(i.quote, checked, null));
  else detail.append(el('div', { class: 'quote unv' }, el('span', { class: 'tag warn', text: 'No quote available. Unverified, not the court\'s words' })));
  if (i.disposition) {
    const dd = el('div', {}, el('span', { class: `chip ${i.disposition.label}`, text: LABELS[i.disposition.label] }));
    for (const q of i.disposition.quotes) dd.append(el('div', { class: q.verified ? 'quote' : 'quote unv' }, q.verified ? `“${q.text}” ` : `${q.text} `, el('span', { class: q.verified ? 'tag ok' : 'tag warn', text: q.verified ? '✓ verified' : 'unverified' })));
    if (!i.disposition.quotes.length) dd.append(el('span', { class: 'small', text: " No disposition sentence found in the order's closing text." }));
    detail.append(dd);
  }
  const note = el('input', { type: 'text', placeholder: checked ? 'Note (optional)' : 'Note required: how you checked this quote' });
  const msg = el('span', { class: 'state', text: stateText(i) });
  const act = (decision) => async () => {
    const by = $('who').value.trim();
    if (!by) { msg.textContent = 'Type your name first (bottom of this section).'; return; }
    const r = await api(`api/dossiers/${S.dossier.id}/items/${encodeURIComponent(i.key)}`, { body: { by, decision, note: note.value || undefined } });
    if (!r.ok) { msg.textContent = r.body.error || 'refused'; return; }
    Object.assign(i, r.body);
    renderDossier();
  };
  detail.append(el('div', { class: 'decide' }, el('button', { type: 'button', text: 'Confirm', onclick: act('confirm') }), el('button', { type: 'button', text: 'Reject', onclick: act('reject') }), note, msg));

  const toggle = el('button', { type: 'button', class: 'chev', 'aria-expanded': 'false', 'aria-controls': detail.id, 'aria-label': `Show details: ${i.title}` });
  const set = (open) => {
    if (open) S.open.add(i.key); else S.open.delete(i.key);
    toggle.setAttribute('aria-expanded', String(open));
    detail.hidden = !open;
    n.classList.toggle('open', open);
  };
  toggle.addEventListener('click', () => { set(!S.open.has(i.key)); onChange(); });
  const statusLabel = i.status === 'pending' ? 'pending' : i.status;
  const row = el('div', { class: 'row' },
    toggle,
    el('span', { class: 'badge', text: i.kind === 'precedent' ? 'precedent' : 'judge ruling' }),
    el('span', { class: 'name' }, link(i.url, i.title)),
    el('span', { class: 'small date', text: i.filed || '' }),
    i.disposition ? el('span', { class: `chip ${i.disposition.label}`, text: LABELS[i.disposition.label] }) : null,
    el('span', { class: checked ? 'tag ok' : 'tag warn', text: checked ? '✓ verified' : 'unverified' }),
    el('span', { class: `tag st-${i.status}`, text: statusLabel }));
  row.addEventListener('click', (e) => { if (e.target.closest('a, button')) return; toggle.click(); });
  const n = el('div', { class: 'item' }, row, detail);
  set(S.open.has(i.key));
  return { node: n, set: (o) => set(o) };
}
const stateText = (i) => (i.status === 'pending' ? 'Pending' : `${i.status === 'confirmed' ? 'Confirmed' : 'Rejected'} by ${i.person.by}${i.person.note ? ` (${i.person.note})` : ''}`);

$('export').addEventListener('click', async () => {
  const r = await api(`api/dossiers/${S.dossier.id}/export`, { body: {} });
  if (!r.ok) { $('exportMsg').textContent = r.body.error || 'refused'; return; }
  download(`dossier-${S.dossier.id}.md`, r.body);
  $('exportMsg').textContent = 'Exported.';
});

function download(name, text) {
  const a = el('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/markdown' })), download: name });
  document.body.append(a); a.click(); a.remove();
}

// ---- judge's practices ----
$('readRules').addEventListener('click', async () => {
  const text = $('rulesText').value.trim();
  const url = $('rulesUrl').value.trim();
  const file = $('rulesPdf').files[0];
  let body;
  if (text) body = { text };
  else if (file) {
    const buf = new Uint8Array(await file.arrayBuffer());
    let bin = '';
    for (let k = 0; k < buf.length; k += 0x8000) bin += String.fromCharCode(...buf.subarray(k, k + 0x8000));
    body = { pdfBase64: btoa(bin), name: file.name };
  } else if (url) body = { url };
  else { $('rulesMsg').textContent = 'Paste text, give a web address, or choose a PDF.'; return; }
  $('rulesMsg').textContent = 'Reading…';
  const r = await api('api/rules', { body });
  if (!r.ok) { $('rulesMsg').textContent = `Could not read the practices: ${r.body.error || r.status}`; return; }
  S.rules = r.body;
  $('rulesMsg').textContent = 'Read. Build the dossier again to attach these practices to it.';
  const box = $('requirements');
  box.replaceChildren();
  for (const q of S.rules.requirements) box.append(el('div', { class: 'req' }, el('strong', { text: `${TYPES[q.type]}: ${valueText(q)}` }), el('div', { class: q.verified ? 'quote' : 'quote unv' }, q.verified ? `“${q.quote}” ` : `${q.quote} `, el('span', { class: q.verified ? 'tag ok' : 'tag warn', text: q.verified ? '✓ verified against the text' : 'unverified' }))));
  for (const t of S.rules.notFound) box.append(el('p', { class: 'small', text: `${TYPES[t]}: Not found in the practices text — read them yourself.` }));
  if (S.dossier) { S.dossier.rules = undefined; }
});

// ---- draft letter ----
function renderArgEdit() {
  const box = $('argEdit');
  box.replaceChildren();
  for (const a of S.dossier.arguments) box.append(el('label', { class: 'small' }, `${a.title} (argument sentence, editable)`, el('textarea', { rows: 2, 'data-ground': a.ground, text: a.argument, style: 'width:100%' })));
}
$('makeDraft').addEventListener('click', async () => {
  if (!S.dossier) { $('draftMsg').textContent = 'Build a dossier first.'; return; }
  if (!S.matter) { $('draftMsg').textContent = 'Choose the matter first (Use this matter, above).'; return; }
  const argumentText = {};
  for (const t of document.querySelectorAll('#argEdit textarea')) argumentText[t.dataset.ground] = t.value;
  const r = await api(`api/dossiers/${S.dossier.id}/draft`, { body: { matterId: S.matter.id, argumentText } });
  if (!r.ok) { $('draftMsg').textContent = r.body.error || 'refused'; return; }
  $('draftMsg').textContent = r.body.file ? `Draft ready: ${r.body.file}` : 'Nothing was drafted for this judge (see below).';
  $('draftText').hidden = false;
  $('draftText').textContent = r.body.markdown;
  const ul = $('checks');
  ul.replaceChildren();
  for (const c of r.body.checks) ul.append(el('li', { class: c.result }, el('b', { text: c.result === 'needs-person' ? 'needs a person' : c.result }), ` ${c.label}: ${c.evidence}`));
  const dl = $('draftDl');
  dl.hidden = !r.body.file;
  if (r.body.file) {
    dl.href = URL.createObjectURL(new Blob([r.body.markdown], { type: 'text/markdown' }));
    dl.download = r.body.file.split('/').pop();
  }
});

init().then(fillMatters);
