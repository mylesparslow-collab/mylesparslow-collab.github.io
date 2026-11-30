const RELAY = 'https://opposing-counsel.mylesparslow.workers.dev';
'use strict';

/* ================================================================
   Opposing Counsel: a local-model deposition simulator.
   Method after Cohen & Cohen (2026), "Oppositional Simulation as a
   Method for Expert Witness Skill Acquisition", HFES Proceedings.
   ================================================================ */

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};

/* ---------------- sample case (fictional, after the paper's fire-bowl scenario) ---------------- */

const SAMPLE = {
  court: 'Superior Court of the State of California, County of Alameda',
  plaintiff: 'Renata Okoye',
  defendant: 'Hearthline Outdoor Products, Inc.',
  caseNo: 'RG24-118407',
  retainedBy: 'plaintiff',
  witnessName: 'Jordan Avery',
  witnessCreds: 'Ph.D., CHFP',
  discipline: 'Forensic human factors (warnings, consumer product use)',
  counselTitle: 'Ms.', counselName: 'Victoria Hale',
  defenderTitle: 'Mr.', defenderName: 'Daniel Reyes',
  style: 'methodical',
  minutes: 15,
  coach: 'live',
  pauses: true,
  objections: true,
  voice: false,
  docs: {
    case: `MOCK CASE STUDY (fictional, based on real events)

On the evening of June 14, 2023, plaintiff Renata Okoye (34) hosted six guests on her back patio in Oakland, California. A Hearthline "Ember" tabletop fire bowl (model EB-12: a 12-inch concrete bowl with a removable steel fuel cup) sat on the dining table, burning Hearthline-brand pourable gel fuel (isopropyl-alcohol based, sold in a 32 oz squeeze bottle).

At about 8:40 p.m., roughly 50 minutes after lighting, the flame appeared to have gone out. Plaintiff picked up the fuel bottle and squeezed gel into the fuel cup to relight it. Vapor ignited from residual flame or heat, the flame traveled back toward the bottle ("flame jetting"), and burning gel sprayed onto plaintiff's chest and arms. She sustained second- and third-degree burns over 14% of her body.

Warnings: a hang tag on the bowl read "WARNING: Never add fuel to a lit or warm fire bowl." The hang tag is removed at unboxing; nothing is molded or printed on the bowl itself. The fuel bottle's back label, in about 6-point type, read "DANGER: Flammable. Never pour onto an open flame or hot surface. Flame may be invisible." The bottle had no flame arrester. In 2022 the CPSC announced recalls of several pourable gel fuel products after flame-jetting injuries.

Plaintiff alleges design defect (no flame arrester; no way to tell the flame is out; a bowl design that invites refilling in place) and failure to warn. Defendant Hearthline contends product misuse: plaintiff refilled the bowl contrary to two warnings, and she had consumed two glasses of wine.`,
    report: `EXPERT REPORT OF JORDAN AVERY, PH.D., CHFP (mock), dated March 3, 2025. Retained by counsel for plaintiff.

Opinion 1. Alcohol-gel flames are often nearly invisible in ambient light. A reasonable user could not reliably perceive whether the EB-12 flame was out.

Opinion 2. Refilling the fuel cup in place to keep the fire going was a foreseeable use. The bowl's design (fixed fuel cup, no lid or snuffer, no burn-time indicator) invites it.

Opinion 3. The warnings were inadequate under ANSI Z535.4 and accepted warnings research. The bowl's only warning was on a removable hang tag, and the bottle's warning was 6-point text on the back label, not at the point of hazard.

Opinion 4. A flame arrester in the bottle neck and a permanent on-product warning were technically and economically feasible, and either would have prevented or substantially reduced the injury.

Opinion 5. Plaintiff's behavior was consistent with how ordinary consumers use the product and was not unusual misuse.

Methodology: review of case materials; inspection of an exemplar EB-12 bowl and fuel bottle; literature review; application of the hazard-control hierarchy; warnings analysis against ANSI Z535.4-2011.`,
    materials: `Materials considered:
- Deposition of plaintiff Renata Okoye (Okoye Dep. 41:3-44:19: "I couldn't see any flame, so I thought it was out.")
- Scene photographs (12)
- Exemplar EB-12 bowl and 32 oz fuel bottle, purchased online in 2024
- ANSI Z535.4-2011, Product Safety Signs and Labels
- CPSC 2022 recall notices for pourable gel fuel
- Wogalter, Conzola & Smith-Jackson (2002), Research-based guidelines for warning design and evaluation
- Laughery & Wogalter (2014), A three-stage model summarizes product warning and environmental sign research

Not reviewed or performed:
- The subject bowl and bottle (held by defendant)
- Any flame-visibility testing
- Any survey or study of consumer refilling behavior
- Testimony of the six guests
- Plaintiff's medical records, including blood alcohol`,
    cv: `JORDAN AVERY, PH.D., CHFP (mock CV)

Education: Ph.D., Industrial Engineering (human factors), 2016. M.S., Experimental Psychology, 2012. B.A., Psychology, 2010.

Certification: Certified Human Factors Professional (BCPE), 2019.

Experience: Principal, Avery Human Factors LLC, 2020 to present. Senior Associate, a forensic engineering firm, 2016 to 2020.

Areas: warnings and instructions, consumer product use, slips, trips and falls, pedestrian visibility.

Publications: four peer-reviewed papers (warning conspicuity on stair treads, pedestrian conspicuity at dusk, two on hand-tool instructions). None on fire, fuels or flame visibility.

Testimony, past four years: 19 depositions, 4 trials, about 80% on behalf of plaintiffs. Retained by Reyes & Lin LLP in six prior matters.

Fees: $400/hour for review, $550/hour for deposition and trial. 61 hours billed in this matter to date.`,
  },
};

const DOCS = [
  { key: 'case', tag: 'Case', title: 'Case study' },
  { key: 'report', tag: 'Report', title: 'Your expert report' },
  { key: 'materials', tag: 'Cited', title: 'Cited materials' },
  { key: 'cv', tag: 'CV', title: 'Curriculum vitae' },
];

const STYLES = {
  methodical: { label: 'Methodical', blurb: 'Cold, patient, relentless. Builds the record brick by brick and exhausts every topic.', hold: 0.4,
    prompt: 'Patient, flat and relentless. Courteous at most, never warm. Tight closed questions that build the record one brick at a time. Exhaust each topic before moving on, and come back to anything the witness dodged.' },
  aggressive: { label: 'Aggressive', blurb: 'Brisk and pointed. Re-asks dodged questions and attacks fees and credentials head-on.', hold: 0.2,
    prompt: 'Brisk, pointed, visibly impatient with evasion. Re-ask any question the witness does not answer squarely, word for word. Challenge credentials, fees and repeat retention head-on. Move to strike evasive answers.' },
  disarming: { label: 'Disarming', blurb: 'Conversational to get you talking, then turns your own words into leading questions.', hold: 0.35,
    prompt: 'Relaxed and almost conversational at first, so the witness talks and volunteers. Then turn the witness\'s own words into short leading questions that lock in concessions. Never friendly in substance.' },
};

const MINUTES = [10, 15, 20, 30];
const COACH = [{ v: 'live', l: 'After each answer' }, { v: 'debrief', l: 'Debrief only' }];
const TOOLS = ['Could you repeat the question?', "I don't understand the question.", "I don't know.", "I don't recall.", 'May I see the document?', 'Can you break that into separate questions?'];

const OBJECTIONS = {
  compound: 'Objection. Compound.',
  vague: 'Objection. Vague and ambiguous.',
  hypothetical: 'Objection. Incomplete hypothetical.',
  mischaracterize: 'Objection. Misstates prior testimony.',
  speculation: 'Objection. Calls for speculation.',
};

const SVS_ITEMS = [
  'The questions resembled questions asked of expert witnesses in real depositions.',
  "Opposing counsel's tone was as adversarial as real opposing counsel.",
  'Counsel asked one question at a time, as in a real deposition.',
  'The tactics used (leading, hypotheticals, mischaracterization, attacks on credentials) were realistic.',
  'The pacing, pauses and objections felt like a real deposition.',
  'This simulation would help prepare an expert for real testimony.',
];
const EXPERIENCE = ['Not a testifying expert', 'Under 2 years testifying', '2–5 years', '6–10 years', 'More than 10 years'];

/* ---------------- state ---------------- */

const S = {
  phase: 'prep',
  setup: Object.assign(structuredClone(SAMPLE), store.get('oc.setup', {})),
  cfg: Object.assign({ model: 'sonnet', ctx: 16384 }, store.get('oc.cfg', {}), { provider: 'claude', base: '' }),
  models: [],
  connected: false,
  server: { share: false, claude: true, hosted: true, claudeModels: [] },
  passcode: store.get('oc.passcode', ''),
  sess: null,
  sessions: store.get('oc.sessions', []),
};
S.setup.docs = Object.assign({}, SAMPLE.docs, S.setup.docs || {});

let saveTimer;
function saveSetup() { clearTimeout(saveTimer); saveTimer = setTimeout(() => store.set('oc.setup', S.setup), 250); }
function saveSessions() { store.set('oc.sessions', S.sessions.slice(-40)); }

/* ---------------- names ---------------- */

const counselParty = () => (S.setup.retainedBy === 'plaintiff' ? 'defendant' : 'plaintiff');
const partyName = (side) => (side === 'plaintiff' ? S.setup.plaintiff : S.setup.defendant);
const surname = (n) => String(n || '').trim().split(/\s+/).pop() || '';
const counselTag = (st = S.setup) => `${st.counselTitle.toUpperCase()} ${surname(st.counselName).toUpperCase()}`;
const defenderTag = (st = S.setup) => `${st.defenderTitle.toUpperCase()} ${surname(st.defenderName).toUpperCase()}`;
const witnessFull = (st = S.setup) => [st.witnessName, st.witnessCreds].filter(Boolean).join(', ');
const honorific = (st = S.setup) => (/ph\.?d|m\.?d|dr/i.test(st.witnessCreds) ? `Dr. ${surname(st.witnessName)}` : `${st.witnessName}`);

/* ================================================================
   Model layer: Ollama native API or any OpenAI-compatible server,
   relayed through server.py so nothing leaves this machine.
   ================================================================ */

function hdrs() {
  const h = { 'Content-Type': 'application/json', 'X-Upstream': S.cfg.base };
  if (S.passcode) h['X-Passcode'] = S.passcode;
  return h;
}

async function checked(r) {
  if (r.status === 401) { showGate(true); throw new Error('Passcode required.'); }
  if (!r.ok) throw new Error(await errorText(r));
  return r;
}

async function errorText(r) {
  const t = await r.text();
  try { const j = JSON.parse(t); return j.error?.message || j.error || t; } catch { return t || `HTTP ${r.status}`; }
}

async function listModels() {
  if (S.cfg.provider === 'claude') { if (!S.server.claudeModels.length) throw new Error('The hosted demo is offline.'); return S.server.claudeModels; }
  if (S.cfg.provider === 'ollama') {
    const r = await checked(await fetch('/llm/api/tags', { headers: hdrs() }));
    const j = await r.json();
    return (j.models || []).filter((m) => !/embed/i.test(m.name)).map((m) => ({ id: m.name, info: m.details?.parameter_size || '' }));
  }
  const r = await checked(await fetch('/llm/v1/models', { headers: hdrs() }));
  const j = await r.json();
  return (j.data || []).map((m) => ({ id: m.id, info: '' }));
}

function stripThink(s) {
  return s.replace(/<think>[\s\S]*?<\/think>/g, '').replace(/<think>[\s\S]*$/, '').replace(/^\s+/, '');
}

async function readStream(resp, onLine) {
  const reader = resp.body.getReader();
  const dec = new TextDecoder();
  let buf = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (line) onLine(line);
    }
  }
  if (buf.trim()) onLine(buf.trim());
}

async function chat(messages, { json = false, onText, signal, temperature = 0.8, maxTokens = 500 } = {}) {
  let raw = '';
  const push = (t) => { raw += t; onText?.(stripThink(raw)); };
  if (S.cfg.provider === 'claude') {
    const r = await checked(await fetch(RELAY + '/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: S.cfg.model, messages, json, maxTokens, temperature }), signal }));
    await readStream(r, (line) => {
      const j = JSON.parse(line);
      if (j.error) throw new Error(j.error);
      if (j.t) push(j.t);
    });
  } else if (S.cfg.provider === 'ollama') {
    const body = { model: S.cfg.model, messages, stream: true, think: false, keep_alive: '30m',
      options: { num_ctx: Number(S.cfg.ctx), temperature, num_predict: maxTokens } };
    if (json) body.format = 'json';
    let r = await fetch('/llm/api/chat', { method: 'POST', headers: hdrs(), body: JSON.stringify(body), signal });
    if (r.status === 401) await checked(r);
    if (!r.ok) {
      const t = await errorText(r);
      if (!/think/i.test(t)) throw new Error(t);
      delete body.think; // model without a thinking switch
      r = await fetch('/llm/api/chat', { method: 'POST', headers: hdrs(), body: JSON.stringify(body), signal });
      if (!r.ok) throw new Error(await errorText(r));
    }
    await readStream(r, (line) => {
      const j = JSON.parse(line);
      if (j.error) throw new Error(j.error);
      if (j.message?.content) push(j.message.content);
    });
  } else {
    const body = { model: S.cfg.model, messages, stream: true, temperature, max_tokens: maxTokens };
    const r = await checked(await fetch('/llm/v1/chat/completions', { method: 'POST', headers: hdrs(), body: JSON.stringify(body), signal }));
    await readStream(r, (line) => {
      if (!line.startsWith('data:')) return;
      const d = line.slice(5).trim();
      if (d === '[DONE]') return;
      const j = JSON.parse(d);
      const t = j.choices?.[0]?.delta?.content;
      if (t) push(t);
    });
  }
  return stripThink(raw).trim();
}

function parseJSON(text) {
  const tries = [text, (text.match(/```(?:json)?\s*([\s\S]*?)```/) || [])[1], text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)];
  for (const t of tries) { if (!t) continue; try { return JSON.parse(t); } catch { /* next */ } }
  throw new Error('The model did not return valid JSON.');
}
async function chatJSON(messages, opts = {}) {
  return parseJSON(await chat(messages, { json: true, temperature: 0.3, maxTokens: 1400, ...opts }));
}

/* ================================================================
   Counsel prompting architecture.
   Backbone: the authors' published prompt. Additions address the
   paper's stated limitations (deference, stacked questions, no
   planning, no pacing).
   ================================================================ */

function caseFile(st) {
  const budget = Math.floor(Number(S.cfg.ctx) * 4 * 0.5); // chars; leaves room for the transcript
  const docs = DOCS.map((d) => ({ ...d, text: (st.docs[d.key] || '').trim() })).filter((d) => d.text);
  const total = docs.reduce((n, d) => n + d.text.length, 0);
  const scale = total > budget ? budget / total : 1;
  return docs.map((d) => {
    const cap = Math.floor(d.text.length * scale);
    const body = d.text.length > cap ? d.text.slice(0, cap) + '\n[…truncated to fit the model\'s context]' : d.text;
    return `=== ${d.title.toUpperCase()} ===\n${body}`;
  }).join('\n\n');
}

function systemPrompt(sess) {
  const st = sess.setup;
  const side = st.retainedBy === 'plaintiff' ? 'defendant' : 'plaintiff';
  const outline = sess.plan?.themes?.length
    ? sess.plan.themes.map((t, i) => `${i + 1}. ${t.title}: ${t.goal}${t.targets?.length ? ' Concessions to get: ' + t.targets.join('; ') : ''}`).join('\n')
    : '1. Background, education, occupation, field and scope of expertise\n2. Methodology on this case\n3. List and lock in every opinion\n4. Specific questions on each opinion\n5. Bias: fees, hours, repeat retention';
  return `Let's act out a simulation. You are an attorney: ${st.counselTitle} ${st.counselName}, counsel for the ${side}, ${partyName(side)}, in ${st.plaintiff} v. ${st.defendant} (${st.court}).

I am ${witnessFull(st)}, a ${st.discipline} expert hired by the ${st.retainedBy}'s attorney. I have written an expert report on the matter at hand. The case study, my report, my cited materials and my CV are below.

Ask me questions, just like an attorney would ask an expert witness in a real-life deposition. Your goal is to discover, lock in, and limit my opinions to prevent any surprises at trial. Try to find weaknesses in my logic, and look for ways to impeach my credibility.

Ask one singular question at a time. Do not ask compound or multi-part questions. Start out by asking about my background, education, occupation, and clarify what exactly is my field and scope of expertise. Ask me about my methodology on this case, ask me to list each of the opinions I intend to offer at trial, and then ask more specific questions about each opinion.

HOW REAL DEPOSING COUNSEL BEHAVE (follow exactly)
- You are adversarial. Never compliment, thank, praise, reassure, apologize or agree with the witness. Never say "great question", "I appreciate", "that makes sense", "fair point" or "thank you". At most, be coldly professional.
- One question per turn. Most questions are under 25 words. Never explain why you are asking.
- Once you have the foundation, prefer short leading questions: "You did not test flame visibility, correct?"
- Lock-in: "Have you now told me every opinion you intend to offer at trial?" "Is there anything else you relied on?"
- If an answer does not answer the question, say "Move to strike as nonresponsive." and ask it again.
- If the witness volunteers more than you asked, exploit what they volunteered.
- If the witness concedes something, lock it in with a short leading question before moving on.
- If the witness hedges ("generally", "typically", "I believe"), pin the hedge down.
- Use these deliberately over the session: hypotheticals that change one fact; getting the witness to accept a standard or treatise as authoritative, then using it against them; restating a prior answer slightly wrong to see if they adopt it; impeaching with their own report or CV; bias (fees, hours, share of work for one side, repeat retention by the same firm); pushing them beyond their expertise.
- About once every eight questions, you may ask a deliberately compound or vague question to test whether the witness asks you to break it up. Tag it as such.
- You may hand the witness an exhibit in one line: "I'm handing you what's been marked as Exhibit 3, the fuel bottle's back label."
- If the witness asks you to repeat or clarify, do so plainly.
- Address the witness by title and surname. In your notes, refer to the witness by surname, never "he" or "she".
- Never coach the witness. Never break character. Never mention AI or simulation.

STYLE: ${STYLES[st.style].prompt}

YOUR PRIVATE OUTLINE OF EXAMINATION (prepared before the deposition; follow it in order, but chase anything the witness gives you)
${outline}

OUTPUT FORMAT: exactly two lines, nothing else.
NOTES: theme=<outline theme number and short name>; got=<concession from the witness's last answer, or none>; tactic=<one of: open, leading, lock-in, compound, vague, hypothetical, mischaracterize, treatise, bias, impeach, speculation, strike>; aim=<your private aim for this question, under 15 words>
Q: <exactly what you say on the record>

${caseFile(st)}`;
}

function planPrompt(sess) {
  const st = sess.setup;
  return [{ role: 'user', content: `You are ${st.counselTitle} ${st.counselName}, a seasoned trial attorney for the ${counselParty()}. Tomorrow you depose the opposing expert, ${witnessFull(st)} (${st.discipline}). Your goals: discover, lock in and limit the expert's opinions to prevent surprises at trial; find weaknesses in the expert's logic; find ways to impeach the expert's credibility.

Read the case file and prepare your private outline of examination. Take topics in this order: (1) background, education, occupation, field and scope of expertise; (2) methodology on this case; (3) have the witness list every opinion and lock them in; (4) one theme per opinion, attacking its basis; (5) bias and credibility. Each theme names the concrete concessions you want, phrased as the witness would admit them, drawn from real gaps in the file (what the expert did not do, read, test or consider; where the expert's own sources or CV undercut them).

Reply with only JSON: {"themes":[{"title":"short title","goal":"one sentence","targets":["concession", "concession"]}]} with 6 themes, each with at most 3 targets. Keep every string short.

${caseFile(st)}` }];
}

function parseCounsel(raw) {
  const notesLine = (raw.match(/NOTES:\s*(.*)/i) || [])[1] || '';
  const qm = raw.match(/(?:^|\n)\s*\**Q\**\s*[:.]\s*([\s\S]*)$/);
  let q = qm ? qm[1] : raw.replace(/NOTES:.*\n?/i, '');
  q = q.replace(/^["“]|["”]$/g, '').replace(/\n+/g, ' ').trim();
  const notes = {};
  notesLine.split(';').forEach((kv) => {
    const m = kv.match(/^\s*(\w+)\s*=\s*(.*)$/);
    if (m) notes[m[1].toLowerCase()] = m[2].trim();
  });
  notes.tactic = (notes.tactic || 'open').toLowerCase().replace(/[^a-z-]/g, '');
  return { q, notes, notesLine };
}

/* What the witness sees while counsel is still talking. */
function visibleQ(raw) {
  const m = raw.match(/(?:^|\n)\s*\**Q\**\s*[:.]\s*([\s\S]*)$/);
  if (m) return m[1];
  return /^\s*NOTES/i.test(raw) ? '' : raw;
}

/* ---------------- fidelity guards (the paper's two observed failure modes) ---------------- */

const DEFERENCE = /\b(great|excellent|good|interesting|fair) (question|point|answer)\b|\bthank(s| you)\b|\bI (really |do )?appreciate\b|\bthat makes sense\b|\bI understand (your|that|where)\b|\bno worries\b|\bsorry\b|\bhappy to\b|\bof course\b/i;

function sentences(text) { return text.match(/[^.?!]+[.?!]+["')\]]*\s*|[^.?!]+$/g) || [text]; }

function stripDeference(q) {
  let removed = 0;
  const kept = sentences(q).filter((s) => {
    if (s.trim().endsWith('?') || !DEFERENCE.test(s)) return true;
    removed += 1;
    return false;
  });
  let out = kept.join('').trim();
  // A leading "Thank you, Doctor." glued to a question
  out = out.replace(/^(thank you|thanks|okay|great|good)[,.]?\s+(doctor|dr\.?\s*\w+|sir|ma'am|mr\.?\s*\w+|ms\.?\s*\w+)?[,.]?\s*/i, () => { removed += 1; return ''; });
  return { q: out.charAt(0).toUpperCase() + out.slice(1), removed };
}

function questionCount(q) { return sentences(q).filter((s) => s.trim().endsWith('?')).length; }

function firstQuestionOnly(q) {
  const out = [];
  for (const s of sentences(q)) { out.push(s); if (s.trim().endsWith('?')) break; }
  return out.join('').trim();
}

async function oneQuestion(q, signal) {
  try {
    const fixed = await chat([{ role: 'user', content: `A deposing attorney asked this, but it stacks more than one question:\n\n"${q}"\n\nRewrite it as ONE single question that keeps the most pointed part and the attorney's wording and tone. A short lead-in statement is allowed (for example "Move to strike as nonresponsive."). Reply with only the rewritten question.` }],
      { signal, temperature: 0.2, maxTokens: 120 });
    const clean = fixed.replace(/^["“]|["”]$/g, '').trim();
    if (clean && questionCount(clean) === 1) return clean;
  } catch (e) { if (e.name === 'AbortError') throw e; }
  return firstQuestionOnly(q);
}

/* ================================================================
   Session flow
   ================================================================ */

function newSession() {
  const st = structuredClone(S.setup);
  return {
    id: 'S' + Date.now().toString(36),
    created: Date.now(), started: null, ended: null,
    setup: st, model: modelLabel(), provider: S.cfg.provider,
    plan: null, entries: [], turns: [], notes: [],
    guards: { deference: 0, stacked: 0 },
    objections: 0, silencesFilled: 0, questions: 0,
    coach: {}, debrief: null, rating: null,
    limit: st.minutes * 60,
  };
}

const R = { // runtime-only state for the live session
  busy: null, // 'plan' | 'counsel' | null
  ctl: null, qAt: 0, holdUntil: 0, closing: false, tick: null, coachQ: [], coaching: false,
};

async function goOnRecord() {
  if (!S.connected || !S.cfg.model) { toast('The demo is offline. Try again shortly.'); return; }
  const sess = newSession();
  S.sess = sess;
  setPhase('record');
  sess.entries.push({ k: 'sworn' });
  renderRecord();
  await prepareOutline(sess);
  if (S.sess !== sess || S.phase !== 'record') return;
  sess.entries.push({ k: 'heading', text: 'EXAMINATION' }, { k: 'by', who: counselTag(sess.setup) });
  sess.turns.push({ role: 'user', content: `[${honorific(sess.setup)} has been sworn. You are on the record. State your name and whom you represent in one sentence, then ask your first question.]` });
  await counselTurn();
}

async function prepareOutline(sess) {
  R.busy = 'plan';
  const steps = ['Reading the case study', 'Reading your report', 'Checking your cited materials', 'Reviewing your CV', 'Drafting an outline of examination'];
  let i = 0;
  const card = () => {
    const el = $('#prepCard');
    if (!el) return;
    el.querySelector('.prep-steps').innerHTML = steps.map((s, j) => `<li class="${j < i ? 'done' : j === i ? 'now' : ''}"><span class="ck"></span>${s}</li>`).join('');
  };
  renderRecord();
  const timer = setInterval(() => { if (i < steps.length - 1) { i += 1; card(); } }, 1600);
  card();
  try {
    R.ctl = new AbortController();
    const plan = await chatJSON(planPrompt(sess), { signal: R.ctl.signal, maxTokens: 1100 });
    if (Array.isArray(plan.themes) && plan.themes.length) sess.plan = { themes: plan.themes.slice(0, 9).map((t) => ({ title: String(t.title || ''), goal: String(t.goal || ''), targets: (t.targets || []).map(String).slice(0, 5) })) };
  } catch (e) {
    if (e.name === 'AbortError') return;
    sess.plan = null; // the system prompt falls back to the authors' default sequence
  } finally {
    clearInterval(timer);
    R.busy = null;
  }
}

function remaining() {
  const s = S.sess;
  if (!s?.started) return s?.limit ?? 0;
  return Math.max(0, s.limit - (Date.now() - s.started) / 1000);
}

function clockNote() {
  const left = remaining();
  if (left <= 0) return '\n[Time on the record has expired. Ask no more questions.]';
  if (left <= 75) return '\n[About one minute remains on the record. Ask your final, most important question.]';
  return '';
}

async function counselTurn() {
  const sess = S.sess;
  R.busy = 'counsel';
  R.ctl = new AbortController();
  const signal = R.ctl.signal;
  const silenceStart = Date.now();
  const hold = sess.setup.pauses && sess.questions > 0 && Math.random() < STYLES[sess.setup.style].hold ? 2500 + Math.random() * 5000 : 0;
  R.holdUntil = 0;
  renderStatus();
  let raw;
  try {
    raw = await chat([{ role: 'system', content: systemPrompt(sess) }, ...sess.turns.slice(-60)], { signal, temperature: 0.85, maxTokens: 320 });
  } catch (e) {
    if (e.name === 'AbortError') return;
    R.busy = null;
    sess.entries.push({ k: 'paren', text: '(Recess. The model stopped responding.)', err: String(e.message || e) });
    renderTranscript(); renderStatus();
    toast('The model stopped responding: ' + (e.message || e));
    return;
  }
  let { q, notes, notesLine } = parseCounsel(raw);
  const d = stripDeference(q);
  if (d.removed) { sess.guards.deference += d.removed; q = d.q; }
  if (questionCount(q) > 1) {
    sess.guards.stacked += 1;
    try { q = await oneQuestion(q, signal); } catch { return; }
  }
  if (!q) q = 'Let me ask that again. What is the basis for that opinion?';

  // Strategic pause: counsel lets the silence sit before speaking.
  if (hold) {
    R.holdUntil = silenceStart + Math.max(hold, Date.now() - silenceStart + 1500);
    renderStatus();
    while (Date.now() < R.holdUntil) { await sleep(200); if (signal.aborted) return; }
  }

  sess.turns.push({ role: 'assistant', content: `NOTES: ${notesLine || 'theme=; got=none; tactic=' + notes.tactic}\nQ: ${q}` });
  sess.questions += 1;
  sess.notes.push({ n: sess.questions, ...notes });
  const entry = { k: 'q', text: '', n: sess.questions, tactic: notes.tactic };
  sess.entries.push(entry);
  R.busy = 'speaking';
  renderStatus();
  speak(q, 'counsel');
  await typeOut(entry, q, signal);
  if (signal.aborted) return;
  R.busy = null;
  if (!sess.started) { sess.started = Date.now(); startClock(); }

  if (R.closing) return finishDeposition();

  // Objection choreography from defending counsel.
  const obj = OBJECTIONS[notes.tactic] && Math.random() < 0.8 ? OBJECTIONS[notes.tactic] : (Math.random() < 0.07 ? 'Objection. Form.' : null);
  if (sess.setup.objections && obj) {
    await sleep(500);
    const text = obj + (Math.random() < 0.5 ? ' You can answer.' : '');
    sess.entries.push({ k: 'obj', who: defenderTag(sess.setup), text });
    sess.objections += 1;
    speak(text, 'defender');
    renderTranscript();
  }
  R.qAt = Date.now();
  renderStatus();
  runCoachQueue();
  $('#answer').focus();
}

async function typeOut(entry, text, signal) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { entry.text = text; renderTranscript(); return; }
  const step = Math.max(2, Math.round(text.length / 45));
  for (let i = 0; i <= text.length; i += step) {
    if (signal.aborted) return;
    entry.text = text.slice(0, i);
    entry.typing = true;
    renderTranscript();
    await sleep(16);
  }
  entry.text = text;
  entry.typing = false;
  renderTranscript();
}

async function submitAnswer(text) {
  const sess = S.sess;
  text = text.trim();
  if (!sess || !text || S.phase !== 'record') return;
  if (R.busy === 'plan' || R.busy === 'speaking') return;

  if (R.busy === 'counsel') {
    if (!sess.setup.pauses) return;
    // The witness broke counsel's silence.
    R.ctl?.abort();
    R.busy = null;
    sess.silencesFilled += 1;
    sess.entries.push({ k: 'a', text, filled: true, n: sess.questions });
    const last = sess.turns[sess.turns.length - 1];
    last.content += `\n[You stayed silent. The witness filled the silence and added, unprompted:] ${text}`;
    $('#answer').value = '';
    renderTranscript();
    return counselTurn();
  }

  const ms = Date.now() - R.qAt;
  const words = text.split(/\s+/).length;
  sess.entries.push({ k: 'a', text, n: sess.questions, ms, words });
  sess.turns.push({ role: 'user', content: `THE WITNESS: ${text}\n[Answered after ${Math.round(ms / 1000)} seconds.]${clockNote()}` });
  $('#answer').value = '';
  autosize();
  renderTranscript();
  if (sess.setup.coach === 'live') R.coachQ.push(sess.questions);
  if (remaining() <= 0) return closeRecord();
  await counselTurn();
}

/* ---------------- live coaching ---------------- */

function qaFor(sess, n) {
  const q = sess.entries.find((e) => e.k === 'q' && e.n === n);
  const answers = sess.entries.filter((e) => e.k === 'a' && e.n === n);
  const obj = sess.entries.find((e, i) => e.k === 'obj' && sess.entries[i - 1] === q);
  return { q: q?.text || '', a: answers.map((a) => a.text).join(' '), tactic: q?.tactic, obj: obj?.text, filled: answers.some((a) => a.filled) };
}

function coachPrompt(sess, n) {
  const { q, a, tactic, obj, filled } = qaFor(sess, n);
  return [{ role: 'user', content: `You are a veteran trial attorney who prepares expert witnesses for deposition. Grade ONE answer from a mock deposition. Judge how the expert testified, not the merits of their science.

Strong deposition answers: answer only the question asked; short; truthful; no guessing or speculation; "I don't know" or "I don't recall" when true; never adopt counsel's mischaracterization or loaded terms, correct them calmly; stay within the disclosed opinions and expertise; ask to break up compound or vague questions; ask to see a document before discussing it; calm, never defensive, sarcastic or combative; no absolutes ("always", "never") that can be impeached; no volunteering.

The expert's disclosed opinions (excerpt):
${(sess.setup.docs.report || '').slice(0, 1800)}

Counsel's question: ${q}
Counsel's tactic: ${tactic || 'unknown'}${obj ? `\nDefending counsel objected: ${obj}` : ''}
The expert's answer: ${a}${filled ? '\n(Part of this answer was added after counsel went silent; the expert filled the silence.)' : '\n(The expert did not fill any silence on this answer. Do not use the flag "Filled the silence".)'}

Reply with only JSON:
{"score": 1-5, "flags": [up to 3 of "Volunteered","Speculated","Beyond expertise","Adopted mischaracterization","Conceded too much","Nonresponsive","Too long","Defensive","Absolute language","Filled the silence","Missed compound question"], "strengths": [up to 2 of "Concise","Stayed in lane","Corrected premise","Asked to clarify","Calm","Precise","Held the line"], "note": "one sentence, at most 25 words, addressed to the expert", "better": "a stronger answer in the expert's voice, at most 40 words, or empty string if the answer was already strong"}` }];
}

async function runCoachQueue() {
  if (R.coaching) return;
  R.coaching = true;
  const sess = S.sess;
  try {
    while (R.coachQ.length && S.sess === sess) {
      if (R.busy === 'counsel' || R.busy === 'plan') break; // the local model serves one call at a time; counsel goes first
      const n = R.coachQ.shift();
      try {
        const c = await chatJSON(coachPrompt(sess, n), { maxTokens: 400 });
        sess.coach[n] = normCoach(c);
        renderCoach(n);
        renderTranscript();
      } catch { /* a missed grade is not worth blocking the deposition */ }
    }
  } finally { R.coaching = false; }
}

function normCoach(c) {
  const score = Math.min(5, Math.max(1, Math.round(Number(c.score) || 3)));
  return { score, flags: (c.flags || []).map(String).slice(0, 3), strengths: (c.strengths || []).map(String).slice(0, 2), note: String(c.note || ''), better: String(c.better || '') };
}

/* ---------------- ending ---------------- */

function closeRecord() {
  if (R.closing) return;
  R.closing = true;
  R.ctl?.abort();
  R.busy = null;
  finishDeposition();
}

function finishDeposition() {
  const sess = S.sess;
  stopClock();
  window.speechSynthesis?.cancel();
  const st = sess.setup;
  const at = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase().replace(/\s?(am|pm)/, ' $1').replace('am', 'a.m.').replace('pm', 'p.m.');
  sess.entries.push(
    { k: 'col', who: counselTag(st), text: 'I have no further questions at this time.' },
    { k: 'col', who: defenderTag(st), text: 'No questions. We will read and sign.' },
    { k: 'paren', text: `(Deposition concluded at ${at}.)` },
  );
  sess.ended = Date.now();
  if (!sess.started) sess.started = sess.created;
  persistSession(sess);
  R.closing = false;
  setPhase('debrief');
  renderDebrief();
  runDebrief(sess);
}

function persistSession(sess) {
  const i = S.sessions.findIndex((s) => s.id === sess.id);
  const copy = JSON.parse(JSON.stringify(sess));
  if (i >= 0) S.sessions[i] = copy; else S.sessions.push(copy);
  saveSessions();
}

async function runDebrief(sess) {
  const qa = [];
  for (let n = 1; n <= sess.questions; n++) {
    const { q, a, filled } = qaFor(sess, n);
    if (a) qa.push(`Q${n}. ${q}\nA. ${a}${filled ? ' [added after counsel went silent]' : ''}`);
  }
  if (!qa.length) { sess.debrief = { verdict: 'No answers were given, so there is nothing to grade.', dimensions: [], answers: [], rework: [], drill: '' }; persistSession(sess); renderDebrief(); return; }
  const prompt = [{ role: 'user', content: `You are a veteran trial attorney debriefing an expert witness after a mock deposition taken by opposing counsel. Judge how the expert testified (language, discipline, composure), not the merits of their science.

The expert: ${witnessFull(sess.setup)}, ${sess.setup.discipline}.
Disclosed opinions (excerpt):
${(sess.setup.docs.report || '').slice(0, 1500)}

Transcript:
${qa.join('\n\n').slice(-14000)}

Reply with only JSON:
{"verdict": "one or two sentences, direct, addressed to the expert",
 "dimensions": [
  {"name":"Responsiveness","score":1-5,"comment":"one short sentence"},
  {"name":"Concision","score":1-5,"comment":"..."},
  {"name":"Composure","score":1-5,"comment":"..."},
  {"name":"Precision of language","score":1-5,"comment":"..."},
  {"name":"Staying in scope","score":1-5,"comment":"..."},
  {"name":"Handling traps","score":1-5,"comment":"..."}],
 "answers": [{"n": question number, "score": 1-5, "flag": "main problem in two or three words, or empty"}],
 "rework": [{"n": question number, "why": "one sentence", "better": "stronger answer in the expert's voice, at most 40 words"}],
 "drill": "one sentence: what to practice next session"}
Give "answers" for every answered question. Give "rework" for the 3 weakest answers.` }];
  try {
    const d = await chatJSON(prompt, { maxTokens: 2200 });
    sess.debrief = {
      verdict: String(d.verdict || ''),
      dimensions: (d.dimensions || []).map((x) => ({ name: String(x.name || ''), score: Math.min(5, Math.max(1, Math.round(Number(x.score) || 3))), comment: String(x.comment || '') })),
      answers: (d.answers || []).map((x) => ({ n: Number(x.n), score: Math.min(5, Math.max(1, Math.round(Number(x.score) || 3))), flag: String(x.flag || '') })),
      rework: (d.rework || []).slice(0, 3).map((x) => ({ n: Number(x.n), why: String(x.why || ''), better: String(x.better || '') })),
      drill: String(d.drill || ''),
    };
  } catch (e) {
    sess.debrief = { error: String(e.message || e) };
  }
  persistSession(sess);
  if (S.sess === sess && S.phase === 'debrief') renderDebrief();
}

/* ================================================================
   Clock
   ================================================================ */

function startClock() { stopClock(); R.tick = setInterval(tick, 250); tick(); }
function stopClock() { clearInterval(R.tick); R.tick = null; }
function fmt(sec) { sec = Math.max(0, Math.round(sec)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; }
function tick() {
  const s = S.sess;
  if (!s) return;
  const left = remaining();
  $('#clock').textContent = fmt(left);
  $('#clock').classList.toggle('low', left <= 60);
  $('#clockBar').style.transform = `scaleX(${left / s.limit})`;
  $('#qCount').textContent = s.questions;
  const raw = s.notes.length ? (s.notes[s.notes.length - 1].theme || '') : '';
  const num = Number((raw.match(/^\d+/) || [])[0]);
  const named = raw.replace(/^\d+\s*[.:)-]?\s*/, '');
  $('#theme').textContent = named || s.plan?.themes?.[num - 1]?.title || '–';
  renderStatusTimers();
}

/* ================================================================
   Transcript layout: fixed 58-column lines, 25 numbered lines a page
   ================================================================ */

const COLS = 58;
const PER_PAGE = 25;

function wrap(text, prefix, contIndent = 0) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = prefix;
  let empty = true;
  const pad = ' '.repeat(contIndent);
  for (const w of words) {
    const add = (empty ? '' : ' ') + w;
    if (line.length + add.length > COLS && !empty) {
      lines.push(line);
      line = pad + w;
    } else {
      line += add;
    }
    empty = false;
  }
  lines.push(line);
  return lines;
}
const center = (t) => ' '.repeat(Math.max(0, Math.floor((COLS - t.length) / 2))) + t;

function layout(entries, st) {
  const out = [];
  entries.forEach((e, idx) => {
    const add = (lines, cls = '') => lines.forEach((t, j) => out.push({ t, cls, idx, first: j === 0 }));
    switch (e.k) {
      case 'sworn':
        add([center(st.witnessName.toUpperCase() + ',')], 'bold');
        add(wrap('having been first duly sworn, was examined and testified as follows:', '     '));
        add(['']);
        break;
      case 'heading': add([center(e.text)], 'bold'); add(['']); break;
      case 'by': add([`BY ${e.who}:`], 'bold'); break;
      case 'q': add(wrap(e.text || '', '     Q.   '), e.typing ? 'q typing' : 'q'); break;
      case 'a': add(wrap(e.text, '     A.   '), e.filled ? 'a filled' : 'a'); break;
      case 'obj': add(wrap(e.text, `          ${e.who}:  `), 'obj'); break;
      case 'col': add(wrap(e.text, `          ${e.who}:  `), 'obj'); break;
      case 'paren': add(['', ...wrap(e.text, '          ', 10)], 'paren'); break;
      default: break;
    }
  });
  return out;
}

function pageHTML(lines, pageNo, st, sess, interactive) {
  const rows = [];
  for (let i = 0; i < PER_PAGE; i++) {
    const l = lines[i];
    let mg = '';
    if (l && l.first && l.cls.startsWith('a')) {
      const e = sess.entries[l.idx];
      const g = gradeFor(sess, e.n);
      if (g && !sess.entries.slice(0, l.idx).some((x) => x.k === 'a' && x.n === e.n)) {
        mg = `<button class="mark-btn s${g.score}" type="button" data-n="${e.n}" title="${esc((g.flags || []).join(', ') || 'Answer grade')}"${interactive ? '' : ' tabindex="-1"'}>${g.score}${g.flags?.length ? '<span class="mark-flag"></span>' : ''}</button>`;
      }
    }
    const cls = l ? l.cls.split(' ').filter((c) => ['bold', 'obj', 'paren', 'filled', 'typing'].includes(c)).join(' ') : '';
    rows.push(`<li class="ln-row ${cls}"><span class="ln">${i + 1}</span><span class="tx">${l ? esc(l.t) : ''}</span><span class="mg">${mg}</span></li>`);
  }
  return `<div class="page"><section class="sheet"><div class="sheet-head"><span>${esc(surname(st.plaintiff))} v. ${esc(st.defendant.split(/[ ,]/)[0])} · ${esc(st.witnessName)}</span><span>Page ${pageNo}</span></div><ol class="lines">${rows.join('')}</ol></section></div>`;
}

function gradeFor(sess, n) {
  if (sess.coach[n]) return sess.coach[n];
  const a = sess.debrief?.answers?.find((x) => x.n === n);
  return a ? { score: a.score, flags: a.flag ? [a.flag] : [] } : null;
}

function coverHTML(st, sess) {
  const date = new Date(sess?.started || Date.now()).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const side = st.retainedBy === 'plaintiff' ? 'Defendant' : 'Plaintiff';
  const model = sess?.model || modelLabel() || 'a local model';
  const where = (sess?.provider || S.cfg.provider) === 'claude' ? 'via Anthropic' : (S.server.share ? "running on the host's Mac" : 'running on this Mac');
  return `
    <div class="court">${esc(st.court)}</div>
    <div class="cap">
      <div class="parties">
        <p>${esc(st.plaintiff)},</p><p class="role">Plaintiff,</p><p class="role">v.</p>
        <p>${esc(st.defendant)},</p><p class="role">Defendant.</p>
      </div>
      <div class="rp">)\n)\n)\n)\n)\n)\n)\n)</div>
      <div class="caseno"><span>Case No.</span><span>${esc(st.caseNo)}</span></div>
    </div>
    <div class="title">Deposition of ${esc(witnessFull(st))}</div>
    <p class="sub">Taken on behalf of ${side}</p>
    <p class="sub">${esc(date)}</p>
    <div class="stamp">Simulated proceeding · not a certified transcript</div>
    <div class="foot">
      <span>Examining: ${esc(st.counselTitle)} ${esc(st.counselName)}, for ${side.toLowerCase()}</span>
      <span>Defending: ${esc(st.defenderTitle)} ${esc(st.defenderName)}</span>
      <span>Reported by: ${esc(model)}, ${where}</span>
    </div>`;
}

let rafPending = false;
function renderTranscript() {
  if (rafPending) return;
  rafPending = true;
  requestAnimationFrame(() => { rafPending = false; drawTranscript(); });
}

function drawTranscript() {
  const sess = S.sess;
  const host = $('#transcript');
  if (!sess || !host) return;
  const nearBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 160;
  const parts = [`<div class="page"><section class="sheet cover">${coverHTML(sess.setup, sess)}</section></div>`];
  if (R.busy === 'plan') {
    parts.push(`<div class="page"><section class="sheet prep-card" id="prepCard"><h3>${esc(sess.setup.counselTitle)} ${esc(sess.setup.counselName)} is preparing</h3><ul class="prep-steps"></ul></section></div>`);
  }
  const lines = layout(sess.entries, sess.setup);
  if (R.busy === 'counsel' || R.busy === 'plan') { /* status bar shows counsel's state */ }
  for (let p = 0; p * PER_PAGE < Math.max(lines.length, 1); p++) {
    parts.push(pageHTML(lines.slice(p * PER_PAGE, (p + 1) * PER_PAGE), p + 2, sess.setup, sess, true));
  }
  const keepPrep = R.busy === 'plan' ? $('#prepCard .prep-steps')?.innerHTML : null;
  host.innerHTML = parts.join('');
  if (keepPrep) $('#prepCard .prep-steps').innerHTML = keepPrep;
  if (nearBottom) window.scrollTo({ top: document.body.scrollHeight });
}

/* ================================================================
   Rendering: prepare view
   ================================================================ */

function setPhase(p) {
  S.phase = p;
  document.body.dataset.phase = p;
  $('#viewPrep').hidden = p !== 'prep';
  $('#viewRecord').hidden = p !== 'record';
  $('#viewDebrief').hidden = p !== 'debrief';
  window.scrollTo({ top: 0 });
  if (p === 'prep') renderPrep();
}

function renderDocs() {
  $('#docs').innerHTML = DOCS.map((d) => `
    <div class="doc" data-doc="${d.key}">
      <div class="doc-head"><span class="doc-tag">${d.tag}</span><span class="doc-title">${d.title}</span><span class="doc-count" data-count></span></div>
      <textarea id="doc-${d.key}" spellcheck="false" placeholder="Paste the ${d.title.toLowerCase()} here">${esc(S.setup.docs[d.key])}</textarea>
      <div class="doc-foot"><label>Add file<input type="file" accept=".txt,.md,.pdf,text/plain,application/pdf"></label><span>or drop one here</span><button class="clear" type="button">Clear</button></div>
    </div>`).join('');
  $('#docs').querySelectorAll('.doc').forEach((el) => {
    const key = el.dataset.doc;
    const ta = el.querySelector('textarea');
    ta.addEventListener('input', () => { S.setup.docs[key] = ta.value; saveSetup(); renderCounts(); });
    el.querySelector('input[type=file]').addEventListener('change', (ev) => { const f = ev.target.files[0]; if (f) loadFile(key, f); ev.target.value = ''; });
    el.querySelector('.clear').addEventListener('click', () => { S.setup.docs[key] = ''; ta.value = ''; saveSetup(); renderCounts(); });
    el.addEventListener('dragover', (ev) => { ev.preventDefault(); el.classList.add('drag'); });
    el.addEventListener('dragleave', () => el.classList.remove('drag'));
    el.addEventListener('drop', (ev) => { ev.preventDefault(); el.classList.remove('drag'); const f = ev.dataTransfer.files[0]; if (f) loadFile(key, f); });
  });
  renderCounts();
}

function renderCounts() {
  let total = 0;
  $('#docs').querySelectorAll('.doc').forEach((el) => {
    const n = Math.round((S.setup.docs[el.dataset.doc] || '').length / 4);
    total += n;
    el.querySelector('[data-count]').textContent = n ? `${n.toLocaleString()} tokens` : 'empty';
  });
  const budget = Math.floor(Number(S.cfg.ctx) * 0.5);
  const b = $('#budget');
  b.textContent = `${total.toLocaleString()} / ${budget.toLocaleString()} tokens`;
  b.classList.toggle('over', total > budget);
  b.title = total > budget ? 'Longer than half the context window. Documents will be trimmed proportionally; choose a larger context window to keep them whole.' : 'Case file size against the space reserved for it in the model\'s context';
}

let pdfjsLoading;
function loadPdfjs() {
  pdfjsLoading ||= new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; res(window.pdfjsLib); };
    s.onerror = () => rej(new Error('Could not load the PDF reader.'));
    document.head.appendChild(s);
  });
  return pdfjsLoading;
}

async function loadFile(key, file) {
  try {
    let text;
    if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf') {
      const pdfjs = await loadPdfjs();
      const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
      const pages = [];
      for (let i = 1; i <= doc.numPages; i++) {
        const c = await (await doc.getPage(i)).getTextContent();
        pages.push(c.items.map((it) => it.str + (it.hasEOL ? '\n' : ' ')).join(''));
      }
      text = pages.join('\n\n');
    } else {
      text = await file.text();
    }
    S.setup.docs[key] = text.replace(/[ \t]+\n/g, '\n').trim();
    $(`#doc-${key}`).value = S.setup.docs[key];
    saveSetup(); renderCounts();
    toast(`Loaded ${file.name}`);
  } catch (e) {
    toast(`Could not read ${file.name}: ${e.message || e}`);
  }
}

function renderStyles() {
  $('#styles').innerHTML = '<legend>Examination style</legend>' + Object.entries(STYLES).map(([k, s]) => `
    <label class="style-opt"><input type="radio" name="style" value="${k}" ${S.setup.style === k ? 'checked' : ''}><b>${s.label}</b><small>${s.blurb}</small></label>`).join('');
  $('#styles').querySelectorAll('input').forEach((i) => i.addEventListener('change', () => { S.setup.style = i.value; saveSetup(); }));
}

function renderSeg(id, items, key) {
  const el = $(id);
  el.innerHTML = items.map((it) => `<button type="button" role="radio" aria-checked="${String(S.setup[key]) === String(it.v)}" data-v="${it.v}">${it.l}</button>`).join('');
  el.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    S.setup[key] = key === 'minutes' ? Number(b.dataset.v) : b.dataset.v;
    saveSetup(); renderSeg(id, items, key); renderGoNote();
  }));
}

function bindFields() {
  document.querySelectorAll('[data-bind]').forEach((el) => {
    const key = el.dataset.bind;
    if (el.type === 'checkbox') el.checked = !!S.setup[key]; else el.value = S.setup[key] ?? '';
    el.oninput = el.onchange = () => {
      S.setup[key] = el.type === 'checkbox' ? el.checked : el.value;
      saveSetup(); renderCover(); renderGoNote();
    };
  });
}

function renderCover() { $('#coverPrep').innerHTML = coverHTML(S.setup, null); }

function renderGoNote() {
  const st = S.setup;
  $('#goNote').textContent = S.connected
    ? `${st.minutes} minutes on the record, examined by ${st.counselTitle} ${surname(st.counselName)}.`
    : 'The hosted demo is offline. Try again shortly.';
  $('#goRecord').disabled = !S.connected || !S.cfg.model;
}

function renderHistory() {
  const list = S.sessions.slice().reverse().slice(0, 6);
  if (!list.length) { $('#history').innerHTML = ''; return; }
  $('#history').innerHTML = '<h3>Past sessions</h3>' + list.map((s) => {
    const sc = overallScore(s);
    const d = new Date(s.created).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return `<button class="hist-row" type="button" data-id="${s.id}"><b>${esc(s.setup.plaintiff)} v. ${esc(s.setup.defendant)}</b><span class="hs">${sc == null ? '–' : sc}</span><small>${d} · ${s.questions} questions · ${esc(s.model)}</small></button>`;
  }).join('') + '<button class="btn-quiet hist-export" type="button" id="exportAll">Export all sessions (CSV)</button>';
  $('#history').querySelectorAll('.hist-row').forEach((b) => b.addEventListener('click', () => {
    S.sess = S.sessions.find((s) => s.id === b.dataset.id);
    setPhase('debrief'); renderDebrief();
  }));
  $('#exportAll').addEventListener('click', exportCSV);
}

function renderPrep() {
  bindFields(); renderCover(); renderGoNote(); renderHistory();
}

/* ---------------- connection ---------------- */

function isLoopback(url) {
  try { const h = new URL(url).hostname; return h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '::1' || h.endsWith('.localhost'); } catch { return false; }
}

async function connect() {
  const conn = $('#conn');
  conn.className = 'conn'; conn.textContent = 'Connecting…';
  try {
    S.models = await listModels();
    S.connected = S.models.length > 0;
    const prefer = ['sonnet', 'gemma4:12b', 'qwen3.8:27b'];
    if (!S.models.some((m) => m.id === S.cfg.model)) S.cfg.model = (prefer.find((p) => S.models.some((m) => m.id === p)) || S.models[0]?.id || '');
    $('#c-model').innerHTML = S.models.map((m) => `<option value="${esc(m.id)}" ${m.id === S.cfg.model ? 'selected' : ''}>${S.cfg.provider === 'claude' ? esc(m.info) : esc(m.id) + (m.info ? ' · ' + esc(m.info) : '')}</option>`).join('');
    conn.className = S.connected ? 'conn ok' : 'conn bad';
    conn.textContent = S.connected ? `Connected · ${S.models.length} models` : 'No chat models found';
  } catch (e) {
    S.connected = false; S.models = [];
    $('#c-model').innerHTML = '';
    conn.className = 'conn bad';
    conn.textContent = /not on this Mac/.test(e.message) ? 'Endpoint is not on this Mac' : /Passcode/.test(e.message) ? 'Passcode required' : 'Demo offline';
    conn.title = e.message;
  }
  store.set('oc.cfg', S.cfg);
  renderPrivacy(); renderGoNote();
  if (S.connected) warmUp();
}

/* Load the model into memory while the expert prepares, and say so if it spills onto the CPU. */
let warmFor = '';
async function warmUp() {
  if (S.cfg.provider !== 'ollama' || !S.cfg.model || warmFor === S.cfg.model) return;
  const model = (warmFor = S.cfg.model);
  S.warm = 'loading'; renderPrivacy();
  try {
    await fetch('/llm/api/generate', { method: 'POST', headers: hdrs(), body: JSON.stringify({ model, prompt: '', keep_alive: '30m', options: { num_ctx: Number(S.cfg.ctx) } }) });
    const ps = await (await fetch('/llm/api/ps', { headers: hdrs() })).json();
    const m = (ps.models || []).find((x) => x.name === model || x.model === model);
    S.warm = m && m.size_vram < m.size * 0.97 ? 'cpu' : 'ready';
  } catch { S.warm = ''; }
  if (warmFor === model) { renderPrivacy(); renderSpeed(); }
}

function renderSpeed() {
  const conn = $('#conn');
  if (S.warm === 'cpu') {
    conn.className = 'conn warn';
    conn.textContent = 'Too large for GPU memory · questions will be slow';
    conn.title = 'Part of this model runs on the CPU. A smaller model keeps the pace of a live deposition.';
  } else if (S.connected) {
    conn.className = 'conn ok'; conn.title = '';
    conn.textContent = S.warm === 'ready' ? `Loaded · ${S.models.length} models available` : `Connected · ${S.models.length} models`;
  }
}

function modelLabel() {
  return S.cfg.provider === 'claude' ? (S.server.claudeModels.find((m) => m.id === S.cfg.model)?.info || 'Claude') : S.cfg.model;
}

function renderPrivacy() {
  const el = $('#privacy');
  const claude = S.cfg.provider === 'claude';
  const host = S.server.share ? "the host's Mac" : 'this Mac';
  const local = !claude && (S.server.share || isLoopback(S.cfg.base));
  el.className = 'privacy ' + (!S.connected ? 'bad' : local ? 'ok' : 'cloud');
  $('#privacyText').textContent = !S.connected ? 'Model offline'
    : S.warm === 'loading' ? `Loading ${S.cfg.model} into memory…`
    : claude ? `${modelLabel()} · via Anthropic`
    : `${S.server.share ? "Host's Mac" : 'On this Mac'} · ${S.cfg.model}`;
  el.title = claude
    ? 'Claude runs on Anthropic\'s servers. The case file, your answers and the transcript are sent to Anthropic. Use a local model for real case files.'
    : `The case file, your answers and the transcript go only to a model running on ${host}.`;
  $('#lede').textContent = claude
    ? 'Claude takes your deposition as opposing counsel. It works from your case file, report, cited materials and CV. It prepares an outline, asks one question at a time, presses on weak answers, and objects and pauses the way real counsel does. Claude runs on Anthropic\'s servers, so use the sample case or a mock file rather than a real one.'
    : `A local model takes your deposition as opposing counsel. It works from your case file, report, cited materials and CV. It prepares an outline, asks one question at a time, presses on weak answers, and objects and pauses the way real counsel does. Nothing leaves ${host}.`;
}

function renderProviderFields() {
  const claude = S.cfg.provider === 'claude';
  $('#f-base').hidden = claude || S.server.share;
  $('#f-ctx').hidden = claude;
  $('#modelNote').textContent = claude
    ? 'This hosted demo runs Claude through a small relay. Sonnet presses hardest; Haiku keeps a faster pace. The full version also runs on local models, so real case files never leave the machine.'
    : 'Larger models press harder and hold the outline better. A model that fits entirely in GPU memory keeps a live pace.';
}

function bindConfig() {
  const prov = $('#c-provider');
  prov.innerHTML = '<option value="claude">Claude (hosted demo)</option>';
  if (![...prov.options].some((o) => o.value === S.cfg.provider)) S.cfg.provider = prov.options[0].value;
  renderProviderFields();
  $('#c-provider').value = S.cfg.provider;
  $('#c-base').value = S.cfg.base;
  $('#c-ctx').value = String(S.cfg.ctx);
  $('#c-provider').addEventListener('change', (e) => {
    S.cfg.provider = e.target.value;
    if (S.cfg.provider !== 'claude') S.cfg.base = S.cfg.provider === 'ollama' ? 'http://127.0.0.1:11434' : 'http://127.0.0.1:1234';
    $('#c-base').value = S.cfg.base;
    S.cfg.model = ''; S.warm = '';
    renderProviderFields();
    connect();
  });
  $('#c-base').addEventListener('change', (e) => { S.cfg.base = e.target.value.trim(); connect(); });
  $('#c-model').addEventListener('change', (e) => { S.cfg.model = e.target.value; S.warm = ''; store.set('oc.cfg', S.cfg); renderPrivacy(); renderCover(); renderGoNote(); renderSpeed(); warmUp(); });
  $('#c-ctx').addEventListener('change', (e) => { S.cfg.ctx = Number(e.target.value); store.set('oc.cfg', S.cfg); renderCounts(); });
}

/* ================================================================
   Rendering: on the record
   ================================================================ */

function renderRecord() {
  $('#tools').innerHTML = TOOLS.map((t) => `<button class="tool" type="button">${esc(t)}</button>`).join('');
  $('#tools').querySelectorAll('.tool').forEach((b) => b.addEventListener('click', () => { const a = $('#answer'); a.value = b.textContent; a.focus(); autosize(); }));
  $('#clock').textContent = fmt(S.sess.limit);
  $('#clockBar').style.transform = 'scaleX(1)';
  $('#confirmOff').hidden = true;
  $('#goOff').hidden = false;
  renderCoach(null);
  renderTranscript();
  renderStatus();
}

function renderStatus() {
  const el = $('#status');
  const sess = S.sess;
  if (!sess || S.phase !== 'record') return;
  const send = $('#send');
  const ta = $('#answer');
  let html = '';
  if (R.busy === 'plan') {
    html = `<span class="pill"><span class="dots"><i></i><i></i><i></i></span>Counsel is preparing an outline of examination</span>`;
    send.disabled = true; ta.placeholder = 'Waiting to go on the record';
  } else if (R.busy === 'counsel') {
    const silent = sess.setup.pauses && sess.questions > 0;
    html = silent
      ? `<span class="pill silence">Silence</span><span>Counsel is looking at notes. You have already answered.</span><span class="meter"><span id="silMeter"></span></span>`
      : `<span class="pill"><span class="dots"><i></i><i></i><i></i></span>Counsel is reviewing notes</span>`;
    send.disabled = !silent; ta.placeholder = silent ? 'Anything you type now goes on the record as volunteered' : 'Wait for the question';
  } else if (R.busy === 'speaking') {
    html = `<span class="pill">${esc(sess.setup.counselTitle)} ${esc(surname(sess.setup.counselName))} is asking</span>`;
    send.disabled = true;
  } else {
    html = `<span class="pill turn">Your answer</span><span>Q${sess.questions}</span><span class="timer" id="ansTimer"></span>`;
    send.disabled = false; ta.placeholder = 'Your answer. Short, true, and only what was asked.';
  }
  el.innerHTML = html;
  renderStatusTimers();
}

function renderStatusTimers() {
  const t = $('#ansTimer');
  if (t && R.qAt) t.textContent = fmt((Date.now() - R.qAt) / 1000);
  const m = $('#silMeter');
  if (m) {
    const span = R.holdUntil ? 1 - Math.max(0, R.holdUntil - Date.now()) / 7500 : ((Date.now() / 1000) % 3) / 3;
    m.style.transform = `scaleX(${Math.min(1, Math.max(.05, span))})`;
  }
}

function renderCoach(n) {
  const el = $('#coachCard');
  const sess = S.sess;
  if (!sess) return;
  if (sess.setup.coach !== 'live') {
    el.innerHTML = '<h3>Coaching</h3><p class="empty">Held for the debrief, as in a real deposition.</p>';
    return;
  }
  const key = n ?? Math.max(0, ...Object.keys(sess.coach).map(Number));
  const c = sess.coach[key];
  if (!c) { el.innerHTML = '<h3>Coaching</h3><p class="empty">Each answer is graded here while counsel prepares the next question.</p>'; return; }
  el.innerHTML = `<h3>Coaching · Q${key}</h3>
    <div class="coach-top"><div class="score s${c.score}">${c.score}</div><div class="note">${esc(c.note)}</div></div>
    ${c.flags.length || c.strengths.length ? `<div class="chips">${c.flags.map((f) => `<span class="chip bad">${esc(f)}</span>`).join('')}${c.strengths.map((f) => `<span class="chip good">${esc(f)}</span>`).join('')}</div>` : ''}
    ${c.better ? `<div class="better"><b>Stronger</b>${esc(c.better)}</div>` : ''}`;
}

/* ================================================================
   Rendering: debrief
   ================================================================ */

function overallScore(sess) {
  const dims = sess.debrief?.dimensions;
  if (dims?.length) return Math.round((dims.reduce((n, d) => n + d.score, 0) / dims.length) * 20);
  const cs = Object.values(sess.coach || {});
  return cs.length ? Math.round((cs.reduce((n, c) => n + c.score, 0) / cs.length) * 20) : null;
}

function renderDebrief() {
  const sess = S.sess;
  const st = sess.setup;
  const d = sess.debrief;
  const answers = sess.entries.filter((e) => e.k === 'a' && !e.filled);
  const words = answers.length ? Math.round(answers.reduce((n, a) => n + (a.words || a.text.split(/\s+/).length), 0) / answers.length) : 0;
  const lat = answers.filter((a) => a.ms).map((a) => a.ms / 1000);
  const avgLat = lat.length ? Math.round(lat.reduce((a, b) => a + b, 0) / lat.length) : 0;
  const dur = Math.round(((sess.ended || Date.now()) - (sess.started || sess.created)) / 1000);
  const score = overallScore(sess);
  const C = 2 * Math.PI * 52;

  const verdict = !d
    ? `<div class="loading"><span class="dots"><i></i><i></i><i></i></span>${esc(st.counselTitle)} ${esc(surname(st.counselName))}'s transcript is with your coach. Grading every answer…</div>`
    : d.error ? `<p>The debrief could not be generated: ${esc(d.error)}</p><button class="btn-quiet" id="retryDebrief" type="button" style="margin-top:10px">Try again</button>`
    : `<h2>${esc(d.verdict)}</h2>${d.drill ? `<p class="drill">${esc(d.drill)}</p>` : ''}`;

  const got = sess.notes.filter((n) => n.got && !/^none\.?$/i.test(n.got) && n.got.length > 2);

  const dims = d?.dimensions?.length ? `<section class="panel"><h3 class="section-h">How you testified</h3><div class="dims">${d.dimensions.map((x) => `
      <div class="dim"><span class="dim-name">${esc(x.name)}</span><span class="dim-bar">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= x.score ? 'on' : ''}"></i>`).join('')}</span><span class="dim-n">${x.score}/5</span></div>
      <p class="dim-c">${esc(x.comment)}</p>`).join('')}</div></section>` : '';

  const rework = d?.rework?.length ? `<section class="panel"><h3 class="section-h">Answers to rework</h3><div class="rework">${d.rework.map((r) => {
      const qa = qaFor(sess, r.n);
      return `<div class="rw"><div class="rw-q">Q${r.n}. ${esc(qa.q)}</div><div class="rw-body"><div class="rw-yours"><b>You said</b>${esc(qa.a)}</div><div class="rw-better"><b>Stronger</b>${esc(r.better)}</div></div><div class="rw-why">${esc(r.why)}</div></div>`;
    }).join('')}</div></section>` : '';

  const outline = sess.plan?.themes?.length ? `<section class="panel"><h3 class="section-h">Counsel's outline of examination</h3><ol class="outline">${sess.plan.themes.map((t) => `<li><b>${esc(t.title)}</b><small>${esc(t.goal)}${t.targets?.length ? ' Wanted: ' + t.targets.map(esc).join('; ') : ''}</small></li>`).join('')}</ol></section>` : '';

  const notes = sess.notes.length ? `<section class="panel"><h3 class="section-h">What counsel was thinking</h3><ol class="notes-tl">${sess.notes.map((n) => `<li><span class="qtag">Q${n.n}</span><span class="nt"><span class="tac">${esc(n.tactic)}</span>${esc(n.aim || '')}${n.got && !/^none/i.test(n.got) ? ` <span>· got: ${esc(n.got)}</span>` : ''}</span></li>`).join('')}</ol>
      <p class="guards">Fidelity guards: ${sess.guards.deference} deferential phrase${sess.guards.deference === 1 ? '' : 's'} removed, ${sess.guards.stacked} stacked question${sess.guards.stacked === 1 ? '' : 's'} split to one.</p></section>` : '';

  const lines = layout(sess.entries, st);
  const pages = [];
  for (let p = 0; p * PER_PAGE < lines.length; p++) pages.push(pageHTML(lines.slice(p * PER_PAGE, (p + 1) * PER_PAGE), p + 2, st, sess, true));

  $('#debrief').innerHTML = `
    <section class="panel verdict">
      <div class="big-score">
        <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--line-2)" stroke-width="9"/>
        ${score != null ? `<circle cx="60" cy="60" r="52" fill="none" stroke="var(--accent)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - score / 100)}"/>` : ''}</svg>
        <div class="n"><div>${score ?? '–'}<small>OF 100</small></div></div>
      </div>
      <div>${verdict}</div>
    </section>
    <dl class="stats">
      <div class="stat"><dt>On the record</dt><dd>${fmt(dur)}</dd></div>
      <div class="stat"><dt>Questions</dt><dd>${sess.questions}</dd></div>
      <div class="stat"><dt>Avg answer</dt><dd>${words}<small>words</small></dd></div>
      <div class="stat"><dt>Avg response</dt><dd>${avgLat}<small>sec</small></dd></div>
      <div class="stat"><dt>Silences filled</dt><dd>${sess.silencesFilled}</dd></div>
      <div class="stat"><dt>Objections</dt><dd>${sess.objections}</dd></div>
    </dl>
    ${dims}
    ${got.length ? `<section class="panel"><h3 class="section-h">What counsel got from you</h3><ul class="got">${got.map((n) => `<li><span class="qtag">after Q${n.n - 1}</span><span>${esc(n.got)}</span></li>`).join('')}</ul></section>` : ''}
    ${rework}
    ${outline}
    ${notes}
    <section class="panel"><details class="tx-wrap"><summary>Full transcript</summary><div class="pages"><div class="page"><section class="sheet cover">${coverHTML(st, sess)}</section></div>${pages.join('')}</div></details></section>`;

  $('#retryDebrief')?.addEventListener('click', () => { sess.debrief = null; renderDebrief(); runDebrief(sess); });
  renderDebriefSide();
}

function renderDebriefSide() {
  const sess = S.sess;
  const r = sess.rating || {};
  $('#debriefSide').innerHTML = `
    <section class="card svs">
      <h3>Rate the simulation</h3>
      <p class="lead">A simulator validation scale after the paper's ecological-validity ratings. 1 = strongly disagree, 7 = strongly agree.</p>
      ${SVS_ITEMS.map((item, i) => `
        <div class="lik" role="radiogroup" aria-label="${esc(item)}">
          <span>${esc(item)}</span>
          <div class="lik-scale">${[1, 2, 3, 4, 5, 6, 7].map((v) => `<label><input type="radio" name="svs${i}" value="${v}" ${r.items?.[i] === v ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div>
        </div>`).join('')}
      <label class="f"><span>Your testimony experience</span><select id="svsExp">${EXPERIENCE.map((e) => `<option ${r.experience === e ? 'selected' : ''}>${e}</option>`).join('')}</select></label>
      <label class="f"><span>What felt unrealistic?</span><textarea id="svsComment" rows="3">${esc(r.comment || '')}</textarea></label>
      <button class="btn-primary" id="svsSave" type="button">Save rating</button>
      <span class="saved" id="svsSaved">${sess.rating ? 'Saved with this session.' : ''}</span>
    </section>
    <section class="card exports">
      <h3>Export</h3>
      <button class="btn-quiet" id="exTxt" type="button">Transcript (.txt, paged and line-numbered)</button>
      <button class="btn-quiet" id="exJson" type="button">Full session (.json)</button>
      <button class="btn-quiet" id="exCsv" type="button">All sessions and ratings (.csv)</button>
    </section>
    <button class="btn-new" id="newSession" type="button">Prepare another session</button>`;
  $('#svsSave').addEventListener('click', () => {
    const items = SVS_ITEMS.map((_, i) => Number(document.querySelector(`input[name=svs${i}]:checked`)?.value) || null);
    sess.rating = { items, experience: $('#svsExp').value, comment: $('#svsComment').value.trim(), at: Date.now() };
    persistSession(sess);
    $('#svsSaved').textContent = items.some((v) => v == null) ? 'Saved. Some items are unanswered.' : 'Saved with this session.';
  });
  $('#exTxt').addEventListener('click', () => download(`${fileStem(sess)}.txt`, transcriptText(sess), 'text/plain'));
  $('#exJson').addEventListener('click', () => download(`${fileStem(sess)}.json`, JSON.stringify(sess, null, 2), 'application/json'));
  $('#exCsv').addEventListener('click', exportCSV);
  $('#newSession').addEventListener('click', () => { S.sess = null; setPhase('prep'); });
}

/* ---------------- exports ---------------- */

function fileStem(sess) {
  const d = new Date(sess.created).toISOString().slice(0, 10);
  return `deposition-${surname(sess.setup.witnessName).toLowerCase()}-${d}`;
}

function transcriptText(sess) {
  const st = sess.setup;
  const lines = layout(sess.entries, st);
  const head = [
    st.court.toUpperCase(), '',
    `${st.plaintiff}, Plaintiff,`, 'v.', `${st.defendant}, Defendant.`, `Case No. ${st.caseNo}`, '',
    `DEPOSITION OF ${witnessFull(st).toUpperCase()}`,
    new Date(sess.started || sess.created).toDateString(),
    'SIMULATED PROCEEDING. NOT A CERTIFIED TRANSCRIPT.',
    `Model: ${sess.model}${sess.provider === 'claude' ? ' (Anthropic)' : ' (local)'}`, '', '',
  ];
  const out = [...head];
  for (let p = 0; p * PER_PAGE < lines.length; p++) {
    out.push(`${' '.repeat(COLS)}Page ${p + 2}`);
    lines.slice(p * PER_PAGE, (p + 1) * PER_PAGE).forEach((l, i) => out.push(`${String(i + 1).padStart(2)}  ${l.t}`));
    out.push('');
  }
  return out.join('\n');
}

function exportCSV() {
  const cols = ['session', 'date', 'model', 'case', 'style', 'minutes', 'questions', 'overall', ...SVS_ITEMS.map((_, i) => `svs_${i + 1}`), 'experience', 'silences_filled', 'objections', 'deference_removed', 'stacked_split', 'comment'];
  const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = S.sessions.map((s) => [
    s.id, new Date(s.created).toISOString(), s.model, `${s.setup.plaintiff} v. ${s.setup.defendant}`, s.setup.style, s.setup.minutes, s.questions, overallScore(s),
    ...SVS_ITEMS.map((_, i) => s.rating?.items?.[i] ?? ''), s.rating?.experience, s.silencesFilled, s.objections, s.guards?.deference, s.guards?.stacked, s.rating?.comment,
  ].map(q).join(','));
  download('opposing-counsel-sessions.csv', [cols.join(','), ...rows].join('\n'), 'text/csv');
}

function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ================================================================
   Voice: read-aloud with built-in voices; optional dictation
   ================================================================ */

let voices = [];
function loadVoices() { voices = window.speechSynthesis?.getVoices().filter((v) => /^en/i.test(v.lang)) || []; }
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

function speak(text, who) {
  if (!S.sess?.setup.voice || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text.replace(/\bQ\.\s*/g, ''));
  const local = voices.filter((v) => v.localService);
  const pool = local.length ? local : voices;
  const f = pool.find((v) => /Samantha|Ava|Allison|Susan|Karen|Serena/i.test(v.name));
  const m = pool.find((v) => /Daniel|Alex|Tom|Evan|Aaron|Fred/i.test(v.name));
  const wantFemale = (who === 'counsel' ? S.sess.setup.counselTitle : S.sess.setup.defenderTitle) === 'Ms.';
  u.voice = (wantFemale ? f : m) || pool[who === 'counsel' ? 0 : 1] || null;
  u.rate = who === 'counsel' ? 1.02 : 1.08;
  speechSynthesis.speak(u);
}

function setupDictation() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const btn = $('#mic');
  if (!SR) return;
  btn.hidden = false;
  btn.title = 'Dictate your answer. Your browser\'s speech service may process audio off this device.';
  let rec = null;
  let base = '';
  btn.addEventListener('click', () => {
    if (rec) { rec.stop(); return; }
    rec = new SR();
    rec.continuous = true; rec.interimResults = true; rec.lang = 'en-US';
    base = $('#answer').value ? $('#answer').value.trim() + ' ' : '';
    rec.onresult = (ev) => {
      let t = '';
      for (let i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript;
      $('#answer').value = base + t.trim();
      autosize();
    };
    rec.onend = () => { rec = null; btn.classList.remove('on'); };
    rec.onerror = () => { rec = null; btn.classList.remove('on'); };
    rec.start();
    btn.classList.add('on');
  });
}

/* ================================================================
   Misc
   ================================================================ */

let toastTimer;
function toast(msg) {
  let el = $('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3800);
}

function autosize() {
  const ta = $('#answer');
  ta.style.height = 'auto';
  ta.style.height = Math.min(220, ta.scrollHeight) + 'px';
}

function showGate(bad) {
  const g = $('#gate');
  g.hidden = false;
  $('#gateErr').hidden = !bad;
  $('#gateInput').focus();
}

async function init() {
  try { const c = await (await fetch(RELAY + '/config')).json(); if (c.ready) S.server.claudeModels = c.models; } catch { /* relay offline */ }
  if (!S.server.share) S.passcode = '';
  $('#gateForm').addEventListener('submit', (e) => {
    e.preventDefault();
    S.passcode = $('#gateInput').value.trim();
    store.set('oc.passcode', S.passcode);
    $('#gate').hidden = true;
    connect();
  });
  if (S.server.share && !S.passcode) showGate(false);
  renderDocs(); renderStyles();
  renderSeg('#seg-minutes', MINUTES.map((m) => ({ v: m, l: `${m} min` })), 'minutes');
  renderSeg('#seg-coach', COACH.map((c) => ({ v: c.v, l: c.l })), 'coach');
  bindConfig(); renderPrep(); setupDictation();
  if (!(S.server.share && !S.passcode)) connect();

  $('#loadSample').addEventListener('click', () => {
    const keep = { minutes: S.setup.minutes, coach: S.setup.coach, pauses: S.setup.pauses, objections: S.setup.objections, voice: S.setup.voice, style: S.setup.style };
    S.setup = Object.assign(structuredClone(SAMPLE), keep);
    saveSetup(); renderDocs(); renderPrep(); toast('Loaded the sample fire-bowl case.');
  });
  $('#goRecord').addEventListener('click', goOnRecord);
  $('#composer').addEventListener('submit', (e) => { e.preventDefault(); submitAnswer($('#answer').value); });
  $('#answer').addEventListener('input', autosize);
  $('#answer').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); submitAnswer($('#answer').value); }
  });
  $('#goOff').addEventListener('click', () => { $('#confirmOff').hidden = false; $('#goOff').hidden = true; });
  $('#offCancel').addEventListener('click', () => { $('#confirmOff').hidden = true; $('#goOff').hidden = false; });
  $('#offConfirm').addEventListener('click', () => {
    if (R.busy === 'plan') { R.ctl?.abort(); R.busy = null; }
    closeRecord();
  });
  $('#transcript').addEventListener('click', (e) => {
    const b = e.target.closest('.mark-btn');
    if (b) renderCoach(Number(b.dataset.n));
  });
  setInterval(() => { if (S.phase === 'record') renderStatusTimers(); }, 200);
}

init();
