const $ = (id) => document.getElementById(id);
let att = null;
const api = async (path, body) => {
  const r = await fetch(path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : undefined);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || r.status);
  return j;
};
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); Object.assign(e, props); for (const k of kids) e.append(k); return e; };
const P = 'demo:treatment-check-attest:';
const remember = (v) => { try { localStorage.setItem(P + 'by', v); } catch {} };
try { $('by').value = localStorage.getItem(P + 'by') || ''; } catch {}
$('by').addEventListener('change', () => remember($('by').value.trim()));

const SAMPLE_ID = 'sample0001';
let reportUrl = null;
api(`/api/attest/${SAMPLE_ID}`).then((a) => { att = a; render(); }).catch((err) => { $('serr').textContent = err.message; });

$('sign').addEventListener('click', async () => {
  const by = $('by').value.trim();
  if (!by) { $('serr').textContent = 'Add your name first.'; $('by').focus(); return; }
  remember(by); $('serr').textContent = '';
  try { att = await api(`/api/attest/${att.id}/signoff`, { by }); render(); } catch (err) { $('serr').textContent = err.message; }
});

const badge = (label, c) => el('span', { className: 'badge ' + c.state, title: c.text, textContent: `${label}: ${c.state === 'pass' ? 'pass' : c.state === 'attention' ? 'attention' : 'not checked'}` });

function decideBtn(row, result, label, note) {
  return el('button', {
    className: row.decision?.result === result ? 'on' : '', textContent: label,
    onclick: async () => {
      const by = $('by').value.trim();
      if (!by) { $('serr').textContent = 'Add your name first.'; $('by').focus(); return; }
      remember(by); $('serr').textContent = '';
      try { await api(`/api/attest/${att.id}/rows/${row.key}/decide`, { by, result, note: note.value.trim() || undefined }); att = await api(`/api/attest/${att.id}`); render(); }
      catch (err) { $('serr').textContent = err.message; }
    },
  });
}

function render() {
  const decided = att.rows.filter((r) => r.decision).length;
  $('answer').classList.remove('hidden');
  $('count').textContent = `${att.rows.length} citations · ${decided} decided` + (att.signoff ? ` · signed by ${att.signoff.by}` : '');
  $('sign').disabled = att.rows.length === 0 || decided < att.rows.length || !!att.signoff;
  if (reportUrl) URL.revokeObjectURL(reportUrl);
  const html = TCAttest.renderReport(att).split("url('/fonts/").join("url('" + new URL('fonts/', location.href).href);
  reportUrl = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  $('report').href = reportUrl;
  $('sha').textContent = att.textSha256;
  $('brieftext').textContent = att.text;
  $('title').textContent = att.title;
  const body = $('rows'); body.replaceChildren();
  for (const r of att.rows) {
    const note = el('input', { placeholder: 'Note (optional)', value: r.decision?.note || '', maxLength: 2000 });
    const cite = el('td', { className: 'mono' }, r.cite);
    const caseCell = el('td', { textContent: r.caseName || '' });
    if (r.quotes?.length) caseCell.append(el('div', { className: 'sub', textContent: 'Quoted in the brief:' }), el('ul', { className: 'quotes' }, ...r.quotes.map((q) => el('li', { textContent: `“${q}”` }))));
    body.append(el('tr', {}, cite,
      caseCell,
      el('td', {}, badge('corpus', r.corpus), ...(r.treatment.state === 'not-checked' ? [] : [badge('treatment', r.treatment)])),
      el('td', {}, el('div', { className: 'row' }, decideBtn(r, 'verified', 'Verified', note), decideBtn(r, 'corrected', 'Corrected', note), decideBtn(r, 'removed', 'Removed', note)), note,
        r.decision ? el('div', { className: 'sub', textContent: `${r.decision.result} by ${r.decision.by}` }) : '')));
  }
}
