const $ = (id) => document.getElementById(id);
const LABEL = { found: 'Found', attention: 'Needs attention', missing: 'Not found', person: 'Needs a person' };
const COUNT_LABEL = { found: 'Found', attention: 'Needs attention', missing: 'Not found', person: 'Needs a person' };
let checks = [];
let file = null;
let run = null;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const initials = (n) => n.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
const eff = (row) => run.review.rows[row.id]?.status ?? row.status;
const unreviewed = () => run.rows.filter((r) => !run.review.rows[r.id]).length;

async function init() {
  checks = await (await fetch('api/checks')).json();
  $('picker').innerHTML = checks.map((c) => `<option value="${esc(c.id)}">${esc(c.picker)}</option>`).join('');
  sampleButtons();
  const last = await fetch('api/runs/latest');
  if (last.ok) { run = await last.json(); $('picker').value = run.rulebook; sampleButtons(); render(); }
}

function sampleButtons() {
  const box = $('sampleBtns');
  box.textContent = '';
  (window.CLEARFORM_SAMPLES || []).filter((s) => s.check === $('picker').value).forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = s.label;
    b.addEventListener('click', () => { setFile(null); $('text').value = s.text; showError(''); });
    box.appendChild(b);
  });
}
$('picker').addEventListener('change', sampleButtons);

function setFile(f) {
  file = f;
  $('chip').hidden = !f;
  $('chipName').textContent = f ? f.name : '';
  $('text').disabled = !!f;
  if (f) $('text').value = '';
  $('file').value = '';
}
$('file').addEventListener('change', (e) => { if (e.target.files[0]) setFile(e.target.files[0]); });
$('chipX').addEventListener('click', () => setFile(null));
const drop = $('drop');
['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
drop.addEventListener('drop', (e) => { const f = e.dataTransfer.files[0]; if (f) setFile(f); });

function showError(msg) { $('err').textContent = msg; $('err').hidden = !msg; }

$('go').addEventListener('click', async () => {
  showError('');
  const text = $('text').value;
  if (!file && !text.trim()) return showError('Paste some text or upload a file first.');
  $('go').disabled = true;
  $('go').textContent = 'Checking…';
  try {
    let res;
    if (file) {
      const fd = new FormData();
      fd.set('check', $('picker').value);
      fd.set('file', file);
      res = await fetch('api/run', { method: 'POST', body: fd });
    } else {
      res = await fetch('api/run', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ check: $('picker').value, text }) });
    }
    const j = await res.json();
    if (!res.ok) throw new Error(j.error || 'Something went wrong.');
    run = j;
    render();
    $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) {
    showError(e.message);
  } finally {
    $('go').disabled = false;
    $('go').textContent = 'Check';
  }
});

function render(openId) {
  const check = checks.find((c) => c.id === run.rulebook);
  const statuses = run.rows.map(eff);
  const n = (s) => statuses.filter((x) => x === s).length;
  const gaps = n('attention') + n('missing');
  $('result').hidden = false;
  $('headline').textContent = gaps ? `${gaps} ${gaps === 1 ? 'gap' : 'gaps'}` : 'No gaps found';
  const v = $('verdict');
  v.textContent = gaps ? 'Gaps' : 'Review';
  v.className = `verdict ${gaps ? 'gaps' : 'review'}`;
  $('via').hidden = run.input.kind !== 'image';
  $('via').textContent = run.input.via;
  const all = unreviewed() === 0;
  $('reviewedBy').hidden = !all;
  $('reviewedBy').textContent = all ? `Reviewed by ${reviewerNames().join(', ')}` : '';
  $('counts').innerHTML = ['found', 'attention', 'missing', 'person'].map((s) => `<div class="count ${s}"><b>${n(s)}</b><span>${COUNT_LABEL[s]}</span></div>`).join('');
  if (document.activeElement !== $('reviewer')) $('reviewer').value = $('reviewer').value || run.review.reviewer || '';
  $('export').disabled = !all;
  $('rows').innerHTML = run.rows.map((row) => rowHtml(row, check)).join('');
  if (openId) { const d = document.querySelector(`details[data-id="${openId}"]`); if (d) d.open = true; }
  wire();
}

function reviewerNames() {
  const entries = Object.values(run.review.rows).sort((a, b) => a.at.localeCompare(b.at));
  const names = [...new Set(entries.map((e) => e.by))];
  return names.length ? names : run.review.reviewer ? [run.review.reviewer] : [];
}

function modelHtml(m) {
  if (!m) return '';
  if (m.error) return `<div><h4>Model suggestion (not a conclusion)</h4><p class="note">The model could not answer: ${esc(m.error)}</p></div>`;
  const q = m.quote
    ? `<p><mark class="${m.quoteVerified ? '' : 'off'}">${esc(m.quoteVerified && m.span ? run.text.slice(m.span[0], m.span[1]) : m.quote)}</mark></p><p class="small">${m.quoteVerified ? '<span class="ok">&#10003; quote found in document</span>' : '<span class="no">&#10007; quote not found in document</span> (this text is the model\'s, not the document\'s)'}</p>`
    : '<p class="small">No quote given.</p>';
  return `<div><h4>Model suggestion (not a conclusion)</h4><p>Answer: <b>${esc(m.answer)}</b>. ${esc(m.reason)}</p>${q}</div>`;
}

function rowHtml(row, check) {
  const rev = run.review.rows[row.id];
  const st = eff(row);
  const ev = row.evidence
    ? `<div><h4>In the document${row.evidence.inFootnote ? ' (footnote)' : ''}</h4><p><mark>${esc(row.evidence.text)}</mark></p></div>`
    : '';
  const fmt = row.formatLaw
    ? `<div><h4>Format rule</h4><blockquote>${esc(row.formatLaw.quote)}</blockquote><p class="small"><span class="cite">${esc(row.formatLaw.cite)}</span> · Checked against <a href="${esc(row.formatLaw.url)}" target="_blank" rel="noopener">${esc(row.formatLaw.source)}</a>, retrieved ${esc(row.formatLaw.retrieved)}</p></div>`
    : '';
  const reviewedLine = rev
    ? `<p class="reviewed">${rev.decision === 'changed' ? `Changed to ${esc(LABEL[rev.status])}` : 'Agreed'} by ${esc(rev.by)}${rev.note ? `: ${esc(rev.note)}` : ''}</p>`
    : '';
  const options = ['found', 'attention', 'missing', 'person'].map((s) => `<option value="${s}"${s === row.status ? ' selected' : ''}>${LABEL[s]}</option>`).join('');
  return `<li><details data-id="${esc(row.id)}">
    <summary><span class="st ${esc(st)}"><span class="dot"></span>${esc(LABEL[st] || st)}</span><span>${esc(row.title)}</span><span class="cite">${esc(row.cite)}</span><span class="done">${rev ? '&#10003; ' + esc(initials(rev.by)) : ''}</span></summary>
    <div class="detail">
      <p class="note">${esc(row.note)}</p>
      ${ev}${fmt}
      <div><h4>The law</h4><blockquote>${esc(row.law.quote)}</blockquote><p class="small"><span class="cite">${esc(row.cite)}</span> · Checked against <a href="${esc(row.law.url)}" target="_blank" rel="noopener">${esc(row.law.source)}</a>, retrieved ${esc(row.law.retrieved)}</p></div>
      ${modelHtml(row.model)}
      ${reviewedLine}
      <div class="actions" data-row="${esc(row.id)}">
        <button type="button" class="ghost go" data-act="agree">Agree</button>
        <button type="button" class="ghost" data-act="change">Change</button>
      </div>
      <div class="change" data-change="${esc(row.id)}" hidden>
        <select aria-label="New status">${options}</select>
        <textarea placeholder="Why" aria-label="Note"></textarea>
        <div class="actions"><button type="button" class="ghost go" data-act="save">Save change</button></div>
      </div>
    </div>
  </details></li>`;
}

function reviewer() { return $('reviewer').value.trim(); }

function wire() {
  document.querySelectorAll('[data-act]').forEach((b) => {
    b.addEventListener('click', async () => {
      const rowId = b.closest('[data-row]')?.dataset.row ?? b.closest('[data-change]').dataset.change;
      if (b.dataset.act === 'change') { const box = document.querySelector(`[data-change="${rowId}"]`); box.hidden = !box.hidden; return; }
      if (!reviewer()) { $('reviewer').focus(); showError('Enter your name as reviewer first.'); return; }
      showError('');
      const body = { reviewer: reviewer(), rowId };
      if (b.dataset.act === 'agree') body.decision = 'agree';
      else {
        const box = document.querySelector(`[data-change="${rowId}"]`);
        body.decision = 'change';
        body.status = box.querySelector('select').value;
        body.note = box.querySelector('textarea').value;
      }
      const res = await fetch(`api/runs/${run.id}/review`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const j = await res.json();
      if (!res.ok) return showError(j.error || 'Could not save that.');
      run = j;
      render(rowId);
    });
  });
}

$('export').addEventListener('click', async () => {
  if (!run || unreviewed() !== 0) return;
  const res = await fetch(`api/runs/${run.id}/report.md`);
  if (!res.ok) return showError('Could not build the report.');
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement('a');
  a.href = url;
  a.download = `clearform-${run.rulebook}-${run.id}.md`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

init();
