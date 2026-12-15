import { solarPosition } from '../engine/solar.js';
import { sunPatches, sunDepth } from '../engine/raycast.js';
import { validatePlan, serialize, deserialize } from '../engine/plan.js';
import { presets } from '../presets/index.js';
import { drawPlan, fitCamera } from './view.js';
import { createDial } from './dial.js';
import { analyze } from './analysis.js';
import { renderSheet } from './sheet.js';
import { cities, nearestCity } from './cities.js';
import { localToUTC, fmtClock, seasonDate, norm360, windName, fmtLen, parseLen, fmtArea } from './time.js';

const $ = (s) => document.querySelector(s);
const clone = (o) => JSON.parse(JSON.stringify(o));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const uid = (p) => `${p}${Date.now().toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`;

const STORE_PLANS = 'heliodon:plans', STORE_CURRENT = 'heliodon:current';
const HINTS = {
  select: '',
  wall: 'Click to place wall corners. Enter or Esc finishes the run.',
  window: 'Click two points along a wall to cut a window into it.',
  room: 'Click the corners of a room. Click the first corner again to close it.',
  obstruction: 'Click the two ends of a neighbouring building face, then set its height.',
  scale: 'Click two points whose real distance you know.',
};

const canvas = $('#plan'), ctx = canvas.getContext('2d'), table = $('#table');
const today = new Date();
const state = {
  plan: null,
  dateStr: `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`,
  minutes: 12 * 60,
  view: 'shafts',
  tool: 'select',
  sel: null,
  draft: [],
  cursor: null,
  cam: { cx: 0, cy: 0, s: 40 },
  W: 0, H: 0,
  analysis: null,
  underlayImg: null,
  history: [],
  playing: false,
};
window.heliodon = state;   // for checks from the console

// ── saved plans ───────────────────────────────────────────────
function savedPlans() {
  try { return JSON.parse(localStorage.getItem(STORE_PLANS)) || {}; } catch { return {}; }
}
function status(text) { $('#status').textContent = text; }
function persistCurrent() {
  try { localStorage.setItem(STORE_CURRENT, serialize(state.plan)); } catch { /* storage full: the plan stays in memory */ }
}

// ── sun ───────────────────────────────────────────────────────
const sunAt = (dateStr, minutes) => {
  const { lat, lon, timeZone } = state.plan.site;
  return solarPosition(new Date(localToUTC(dateStr, minutes, timeZone)), lat, lon);
};
const year = () => Number(state.dateStr.slice(0, 4));

// ── plan changes ──────────────────────────────────────────────
function mutate(fn) {
  state.history.push(serialize(state.plan));
  if (state.history.length > 60) state.history.shift();
  fn(state.plan);
  planChanged();
}
function undo() {
  const prev = state.history.pop();
  if (!prev) return;
  state.plan = deserialize(prev);
  state.sel = null; state.draft = [];
  loadUnderlay();
  planChanged();
}

let analysisTimer = 0;
function planChanged() {
  persistCurrent();
  state.analysis = null;
  clearTimeout(analysisTimer);
  analysisTimer = setTimeout(() => {
    state.analysis = state.plan.rooms.length ? analyze(state.plan, year()) : null;
    renderRooms();
    draw();
  }, 120);
  renderAll();
}

function setPlan(plan, { fit = true } = {}) {
  const res = validatePlan(plan);
  if (!res.ok) { status(`That plan can't be opened: ${res.errors[0]}`); return false; }
  state.plan = res.plan;
  state.sel = null; state.draft = []; state.history = [];
  loadUnderlay();
  if (fit) fitView();
  planChanged();
  return true;
}

function loadUnderlay() {
  const url = state.plan.underlay && state.plan.underlay.dataUrl;
  if (!url) { state.underlayImg = null; return; }
  if (state.underlayImg && state.underlayImg.src === url) return;
  const img = new Image();
  img.onload = () => { state.underlayImg = img; draw(); };
  img.src = url;
}

function fitView() {
  if (!state.W) return;
  const b = { ...state.plan };
  if (!b.walls.length && !b.rooms.length && state.underlayImg) {
    const u = b.underlay;
    b.underlay = { ...u, w: state.underlayImg.naturalWidth, h: state.underlayImg.naturalHeight };
  }
  state.cam = fitCamera(b, state.W, state.H);
}

// ── drawing ───────────────────────────────────────────────────
function resize() {
  const r = table.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  const first = !state.W;
  state.W = r.width; state.H = r.height;
  canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (first && state.plan) fitView();
  draw();
}

function draw() {
  if (!state.plan || !state.W) return;
  const sun = sunAt(state.dateStr, state.minutes);
  const grid = state.view !== 'shafts' && state.analysis ? state.analysis[state.view].grid : null;
  drawPlan(ctx, state.W, state.H, state.cam, state.plan, {
    sun, grid,
    patches: grid ? null : sunPatches(state.plan, sun),
    sel: state.sel, draft: state.draft, cursor: state.tool === 'select' ? null : state.cursor,
    underlayImg: state.underlayImg, units: state.plan.displayUnits, tool: state.tool,
  });
}

const dial = createDial($('#dial'), { onTime: (m) => { state.minutes = m; stopPlay(); renderSun(); draw(); } });

function renderSun() {
  const p = state.plan, units = p.displayUnits;
  const sun = sunAt(state.dateStr, state.minutes);
  dial.update({
    sunAt, dateStr: state.dateStr, minutes: state.minutes, north: p.northDeg,
    siteKey: `${p.site.lat},${p.site.lon},${p.site.timeZone}`,
    refs: [
      { label: 'winter', dateStr: seasonDate('winter', year(), p.site.lat) },
      { label: 'summer', dateStr: seasonDate('summer', year(), p.site.lat) },
    ],
  });
  $('#clock').textContent = fmtClock(state.minutes);
  $('#time').value = state.minutes;
  $('#date').value = state.dateStr;
  for (const b of $('#seasons').children) b.setAttribute('aria-pressed', String(seasonDate(b.dataset.season, year(), p.site.lat) === state.dateStr));

  let rise = null, set = null;
  for (let m = 0; m < 1440; m += 5) {
    if (sunAt(state.dateStr, m).elevationDeg > 0) { if (rise === null) rise = m; set = m; }
  }
  let reach = 0;
  if (sun.elevationDeg > 0) for (const w of p.windows) reach = Math.max(reach, sunDepth(p, w.id, sun));
  const up = sun.elevationDeg > 0;
  $('#read').innerHTML = `
    <dt>Sun direction</dt><dd>${up ? `${Math.round(sun.azimuthDeg)}° ${windName(sun.azimuthDeg)}` : 'below horizon'}</dd>
    <dt>Height above horizon</dt><dd>${up ? `${sun.elevationDeg.toFixed(1)}°` : '–'}</dd>
    <dt>Sun reaches in</dt><dd>${reach > 0 ? fmtLen(reach, units) : 'no direct sun'}</dd>
    <dt>Sunrise, sunset</dt><dd>${rise === null ? 'sun stays down' : `${fmtClock(rise)}, ${fmtClock(set + 5)}`}</dd>`;
  const alert = $('#alert');
  if (up && sun.elevationDeg < 25 && reach > 0) {
    const west = sun.azimuthDeg > 225 && sun.azimuthDeg < 315;
    alert.textContent = west
      ? `Low western sun reaches ${fmtLen(reach, units)} in. Expect glare and heat at this hour.`
      : `Low sun reaches ${fmtLen(reach, units)} in. Expect glare on screens facing the windows.`;
    alert.hidden = false;
  } else alert.hidden = true;
}

function renderRooms() {
  const host = $('#rooms'), a = state.analysis, units = state.plan.displayUnits;
  if (!state.plan.rooms.length) { host.innerHTML = '<p class="empty">Outline a room with the Room tool to see its sun hours.</p>'; return; }
  if (!a) { host.innerHTML = '<p class="empty">Working out the year…</p>'; return; }
  const scale = Math.max(4, ...a.rooms.map((r) => Math.max(r.winterMean, r.summerMean)));
  host.innerHTML = a.rooms.map((r) => `<div class="room">
      <header><b>${esc(r.name)}</b><span>${fmtArea(r.area, units)}</span></header>
      <div class="bars">
        <span>Winter</span><span class="track"><i class="fill" style="width:${(r.winterMean / scale) * 100}%"></i></span><span class="v">${r.winterMean.toFixed(1)} h</span>
        <span>Summer</span><span class="track"><i class="fill summer" style="width:${(r.summerMean / scale) * 100}%"></i></span><span class="v">${r.summerMean.toFixed(1)} h</span>
      </div>
      <ul class="flags">${r.flags.map((f) => `<li class="${f.kind}">${esc(f.text)}</li>`).join('')}</ul>
    </div>`).join('');
}

function renderPlanFields() {
  const p = state.plan, saved = savedPlans();
  const sel = $('#planSelect');
  const presetNames = presets.map((x) => x.name);
  const isPreset = presetNames.includes(p.name), isSaved = p.name in saved;
  sel.innerHTML =
    (isPreset || isSaved ? '' : `<option value="" selected>${esc(p.name)} (not saved)</option>`) +
    `<optgroup label="Examples">${presets.map((x, i) => `<option value="p:${i}"${x.name === p.name && !isSaved ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>` +
    (Object.keys(saved).length ? `<optgroup label="Saved on this device">${Object.keys(saved).map((n) => `<option value="s:${esc(n)}"${n === p.name ? ' selected' : ''}>${esc(n)}</option>`).join('')}</optgroup>` : '');
  if (document.activeElement !== $('#planName')) $('#planName').value = p.name;
  const { city, exact } = nearestCity(p.site.lat, p.site.lon);
  $('#city').innerHTML = (exact ? '' : '<option value="" selected>Custom location</option>') +
    cities.map((c, i) => `<option value="${i}"${exact && c === city ? ' selected' : ''}>${esc(c.name)}</option>`).join('');
  if (document.activeElement !== $('#lat')) $('#lat').value = p.site.lat;
  if (document.activeElement !== $('#lon')) $('#lon').value = p.site.lon;
  if (document.activeElement !== $('#ceiling')) $('#ceiling').value = fmtLen(p.ceilingHeight, p.displayUnits);
  for (const b of $('#units').children) b.setAttribute('aria-pressed', String(b.dataset.units === p.displayUnits));
  $('#deletePlan').hidden = !isSaved;
  $('#needle').setAttribute('transform', `rotate(${-p.northDeg})`);
  $('#northOut').textContent = `top faces ${windName(p.northDeg)}`;
}

function renderInspector() {
  const host = $('#inspector'), s = state.sel, p = state.plan, units = p.displayUnits;
  const item = s && p[{ wall: 'walls', window: 'windows', room: 'rooms', obstruction: 'obstructions' }[s.type]].find((x) => x.id === s.id);
  if (!item) { host.hidden = true; host.innerHTML = ''; return; }
  const len = item.a ? fmtLen(Math.hypot(item.b[0] - item.a[0], item.b[1] - item.a[1]), units) : '';
  const field = (key, label, value) => `<label class="field"><span>${label}</span><input type="text" data-key="${key}" value="${esc(value)}" autocomplete="off"></label>`;
  let html = '';
  if (s.type === 'wall') html = `<h2>Wall, ${len} long</h2>`;
  if (s.type === 'window') html = `<h2>Window, ${len} wide</h2><div class="pair">${field('sill', 'Sill height', fmtLen(item.sill, units))}${field('head', 'Head height', fmtLen(item.head, units))}</div>`;
  if (s.type === 'obstruction') html = `<h2>Neighbouring building, ${len} wide</h2>${field('height', 'Height above this floor', fmtLen(item.height, units))}`;
  if (s.type === 'room') html = `<h2>Room</h2>${field('name', 'Name', item.name)}`;
  host.innerHTML = `${html}<div class="actions"><button type="button" class="btn danger" data-act="delete">${s.type === 'window' ? 'Fill window back in' : 'Delete'}</button></div>`;
  host.hidden = false;
}

function renderChrome() {
  for (const b of $('#tools').querySelectorAll('[data-tool]')) b.setAttribute('aria-pressed', String(b.dataset.tool === state.tool));
  for (const b of $('#viewSeg').children) b.setAttribute('aria-pressed', String(b.dataset.view === state.view));
  $('#hint').textContent = HINTS[state.tool];
  $('#legend').hidden = state.view === 'shafts';
  $('#legendCap').textContent = state.view === 'winter' ? 'Direct sun on the shortest day' : 'Direct sun on the longest day';
  canvas.style.cursor = state.tool === 'select' ? 'default' : 'crosshair';
}

function renderAll() { renderChrome(); renderPlanFields(); renderInspector(); renderSun(); renderRooms(); draw(); }

// ── geometry helpers for the tracer ───────────────────────────
const toWorld = (ev) => {
  const r = canvas.getBoundingClientRect();
  return [state.cam.cx + (ev.clientX - r.left - state.W / 2) / state.cam.s, state.cam.cy - (ev.clientY - r.top - state.H / 2) / state.cam.s];
};
function project(p, s) {
  const dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], L2 = dx * dx + dy * dy || 1e-12;
  const t = Math.max(0, Math.min(1, ((p[0] - s.a[0]) * dx + (p[1] - s.a[1]) * dy) / L2));
  const q = [s.a[0] + dx * t, s.a[1] + dy * t];
  return { q, t, d: Math.hypot(p[0] - q[0], p[1] - q[1]) };
}
function nearest(list, p, maxPx) {
  let best = null;
  for (const s of list) {
    const r = project(p, s);
    if (r.d * state.cam.s <= maxPx && (!best || r.d < best.d)) best = { ...r, item: s };
  }
  return best;
}
function inPolygon(p, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const round = (v) => Math.round(v * 1000) / 1000;

// Snap to existing corners first, then square up against the last point, then to a 5 cm grid.
function snap(p) {
  const pts = [...state.draft];
  for (const s of [...state.plan.walls, ...state.plan.windows]) pts.push(s.a, s.b);
  for (const q of pts) if (Math.hypot(q[0] - p[0], q[1] - p[1]) * state.cam.s < 10) return [q[0], q[1]];
  let [x, y] = p;
  const last = state.draft[state.draft.length - 1];
  if (last && state.tool !== 'scale') {
    const ang = Math.abs((Math.atan2(y - last[1], x - last[0]) * 180) / Math.PI);
    if (ang < 5 || ang > 175) y = last[1];
    else if (Math.abs(ang - 90) < 5) x = last[0];
  }
  return [round(Math.round(x / 0.05) * 0.05), round(Math.round(y / 0.05) * 0.05)];
}

function pick(p) {
  const w = nearest(state.plan.windows, p, 9); if (w) return { type: 'window', id: w.item.id };
  const a = nearest(state.plan.walls, p, 8); if (a) return { type: 'wall', id: a.item.id };
  const o = nearest(state.plan.obstructions, p, 9); if (o) return { type: 'obstruction', id: o.item.id };
  const r = state.plan.rooms.find((room) => inPolygon(p, room.polygon)); if (r) return { type: 'room', id: r.id };
  return null;
}

function finishDraft() {
  const d = state.draft;
  if (state.tool === 'room' && d.length >= 3) {
    mutate((p) => p.rooms.push({ id: uid('r'), name: `Room ${p.rooms.length + 1}`, polygon: d.map((q) => [...q]) }));
    state.sel = { type: 'room', id: state.plan.rooms[state.plan.rooms.length - 1].id };
  }
  state.draft = [];
  renderInspector(); draw();
}

function click(raw) {
  const p = state.plan;
  if (state.tool === 'wall') {
    const q = snap(raw), last = state.draft[state.draft.length - 1];
    if (last && (last[0] !== q[0] || last[1] !== q[1])) mutate((pl) => pl.walls.push({ id: uid('w'), a: [...last], b: [...q] }));
    state.draft = [q];
  } else if (state.tool === 'room') {
    const q = snap(raw), first = state.draft[0];
    if (first && state.draft.length >= 3 && first[0] === q[0] && first[1] === q[1]) return finishDraft();
    state.draft.push(q);
  } else if (state.tool === 'obstruction') {
    const q = snap(raw);
    if (!state.draft.length) state.draft = [q];
    else {
      const a = state.draft[0];
      state.draft = [];
      if (a[0] !== q[0] || a[1] !== q[1]) {
        mutate((pl) => pl.obstructions.push({ id: uid('o'), a, b: q, height: 15 }));
        state.sel = { type: 'obstruction', id: p.obstructions[p.obstructions.length - 1].id };
        renderInspector();
      }
    }
  } else if (state.tool === 'window') {
    const hit = nearest(p.walls, raw, 16);
    if (!hit) return status('Click on a wall to place the window.');
    const q = hit.q.map(round);
    if (!state.draft.length || state.windowWall !== hit.item.id) { state.draft = [q]; state.windowWall = hit.item.id; }
    else {
      const wall = hit.item, a = state.draft[0];
      state.draft = [];
      const ta = project(a, wall).t, tb = hit.t;
      const [p1, p2] = ta <= tb ? [a, q] : [q, a];
      if (Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) < 0.1) return status('That window is too narrow. Click two points farther apart.');
      const head = round(Math.min(2.2, p.ceilingHeight - 0.2));
      mutate((pl) => {
        pl.walls = pl.walls.filter((w) => w.id !== wall.id);
        const far = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]) > 0.01;
        if (far(wall.a, p1)) pl.walls.push({ id: uid('w'), a: [...wall.a], b: [...p1] });
        if (far(p2, wall.b)) pl.walls.push({ id: uid('w'), a: [...p2], b: [...wall.b] });
        pl.windows.push({ id: uid('g'), a: far(wall.a, p1) ? [...p1] : [...wall.a], b: far(p2, wall.b) ? [...p2] : [...wall.b], sill: Math.min(0.9, head - 0.3), head });
      });
      state.sel = { type: 'window', id: p.windows[p.windows.length - 1].id };
      renderInspector();
    }
  } else if (state.tool === 'scale') {
    if (!state.draft.length) state.draft = [raw];
    else {
      const a = state.draft[0], measured = Math.hypot(raw[0] - a[0], raw[1] - a[1]);
      state.draft = [];
      if (measured < 1e-6) return;
      const units = p.displayUnits;
      const answer = window.prompt(`How long is that in real life? (${units === 'metric' ? 'metres' : 'feet, for example 12 or 12\' 6'})`, fmtLen(measured, units));
      const known = answer === null ? NaN : parseLen(answer, units);
      if (!(known > 0)) return draw();
      const k = known / measured;
      mutate((pl) => {
        const sc = (q) => { q[0] = round(q[0] * k); q[1] = round(q[1] * k); };
        for (const s of [...pl.walls, ...pl.windows, ...pl.obstructions]) { sc(s.a); sc(s.b); }
        for (const r of pl.rooms) r.polygon.forEach(sc);
        pl.underlay.metersPerPixel *= k; pl.underlay.offset = pl.underlay.offset.map((v) => v * k);
      });
      state.cam.cx *= k; state.cam.cy *= k; state.cam.s /= k;
      status(`Scale set: that distance is now ${fmtLen(known, units)}.`);
      setTool('select');
    }
  }
  draw();
}

function setTool(tool) { state.tool = tool; state.draft = []; state.cursor = null; renderChrome(); draw(); }

function removeSelected() {
  const s = state.sel; if (!s) return;
  mutate((p) => {
    if (s.type === 'wall') p.walls = p.walls.filter((x) => x.id !== s.id);
    if (s.type === 'obstruction') p.obstructions = p.obstructions.filter((x) => x.id !== s.id);
    if (s.type === 'room') p.rooms = p.rooms.filter((x) => x.id !== s.id);
    if (s.type === 'window') {
      const w = p.windows.find((x) => x.id === s.id);
      p.windows = p.windows.filter((x) => x.id !== s.id);
      if (w) p.walls.push({ id: uid('w'), a: w.a, b: w.b });
    }
  });
  state.sel = null; renderInspector(); draw();
}

// ── pointer and keys on the table ─────────────────────────────
let pan = null;
canvas.addEventListener('pointerdown', (ev) => {
  canvas.focus();
  const raw = toWorld(ev);
  if (state.tool === 'select' || ev.button === 1) {
    if (ev.button === 0) { state.sel = pick(raw); renderInspector(); draw(); }
    pan = { x: ev.clientX, y: ev.clientY, cx: state.cam.cx, cy: state.cam.cy };
    canvas.setPointerCapture(ev.pointerId);
  } else if (ev.button === 0) click(raw);
});
canvas.addEventListener('pointermove', (ev) => {
  if (pan) {
    state.cam.cx = pan.cx - (ev.clientX - pan.x) / state.cam.s;
    state.cam.cy = pan.cy + (ev.clientY - pan.y) / state.cam.s;
    return draw();
  }
  if (state.tool === 'select') return;
  const raw = toWorld(ev);
  if (state.tool === 'window') { const hit = nearest(state.plan.walls, raw, 16); state.cursor = hit ? hit.q : raw; }
  else state.cursor = state.tool === 'scale' ? raw : snap(raw);
  draw();
});
canvas.addEventListener('pointerup', () => { pan = null; });
canvas.addEventListener('dblclick', () => { if (state.tool === 'wall' || state.tool === 'room') finishDraft(); });
canvas.addEventListener('wheel', (ev) => {
  ev.preventDefault();
  const before = toWorld(ev);
  state.cam.s = Math.max(4, Math.min(400, state.cam.s * Math.exp(-ev.deltaY * 0.0015)));
  const after = toWorld(ev);
  state.cam.cx += before[0] - after[0]; state.cam.cy += before[1] - after[1];
  draw();
}, { passive: false });

window.addEventListener('keydown', (ev) => {
  if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'z') { ev.preventDefault(); return undo(); }
  if ((ev.target.matches && ev.target.matches('input, select, textarea')) || ev.metaKey || ev.ctrlKey || $('#sheet').open) return;
  const tool = { v: 'select', w: 'wall', g: 'window', r: 'room', n: 'obstruction', s: 'scale' }[ev.key.toLowerCase()];
  if (tool) return setTool(tool);
  if (ev.key === 'Escape') { if (state.draft.length) { state.draft = []; draw(); } else setTool('select'); }
  if (ev.key === 'Enter') finishDraft();
  if (ev.key === 'Delete' || ev.key === 'Backspace') removeSelected();
  if (ev.key.toLowerCase() === 'f') { fitView(); draw(); }
});

// ── controls ──────────────────────────────────────────────────
$('#tools').addEventListener('click', (ev) => { const b = ev.target.closest('[data-tool]'); if (b) setTool(b.dataset.tool); });
$('#undo').addEventListener('click', undo);
$('#fit').addEventListener('click', () => { fitView(); draw(); });
$('#viewSeg').addEventListener('click', (ev) => { const b = ev.target.closest('[data-view]'); if (b) { state.view = b.dataset.view; renderChrome(); draw(); } });

$('#time').addEventListener('input', (ev) => { state.minutes = Number(ev.target.value); stopPlay(); renderSun(); draw(); });
$('#date').addEventListener('change', (ev) => { if (ev.target.value) { state.dateStr = ev.target.value; planChanged(); } });
$('#seasons').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-season]'); if (!b) return;
  state.dateStr = seasonDate(b.dataset.season, year(), state.plan.site.lat);
  renderSun(); draw();
});

let playTimer = 0;
function stopPlay() { state.playing = false; cancelAnimationFrame(playTimer); $('#play').setAttribute('aria-pressed', 'false'); $('#play').textContent = 'Play the day'; }
$('#play').addEventListener('click', () => {
  if (state.playing) return stopPlay();
  state.playing = true; $('#play').setAttribute('aria-pressed', 'true'); $('#play').textContent = 'Stop';
  let lastT = performance.now();
  const tick = (t) => {
    if (!state.playing) return;
    state.minutes = (state.minutes + ((t - lastT) / 1000) * 90) % 1440;   // a day in 16 seconds
    lastT = t;
    renderSun(); draw();
    playTimer = requestAnimationFrame(tick);
  };
  playTimer = requestAnimationFrame(tick);
});

// north ring
const compass = $('#compass');
const turn = (ev) => {
  const r = compass.querySelector('svg').getBoundingClientRect();
  const ang = (Math.atan2(ev.clientX - (r.left + r.width / 2), -(ev.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
  state.plan.northDeg = norm360(Math.round(-ang / (ev.shiftKey ? 1 : 5)) * (ev.shiftKey ? 1 : 5));
  renderPlanFields(); renderSun(); draw();
};
compass.addEventListener('pointerdown', (ev) => { state.history.push(serialize(state.plan)); compass.setPointerCapture(ev.pointerId); turn(ev); });
compass.addEventListener('pointermove', (ev) => { if (compass.hasPointerCapture(ev.pointerId)) turn(ev); });
compass.addEventListener('pointerup', planChanged);

// plan fields
$('#planSelect').addEventListener('change', (ev) => {
  const v = ev.target.value;
  if (v.startsWith('p:')) setPlan(clone(presets[Number(v.slice(2))]));
  else if (v.startsWith('s:')) { try { setPlan(deserialize(savedPlans()[v.slice(2)])); } catch (e) { status(e.message); } }
});
$('#planName').addEventListener('change', (ev) => { const v = ev.target.value.trim(); if (v) mutate((p) => { p.name = v; }); });
$('#city').addEventListener('change', (ev) => {
  const c = cities[Number(ev.target.value)]; if (!c || ev.target.value === '') return;
  mutate((p) => { p.site = { lat: c.lat, lon: c.lon, timeZone: c.timeZone }; });
});
for (const key of ['lat', 'lon']) {
  $(`#${key}`).addEventListener('change', (ev) => {
    const v = Number(ev.target.value), max = key === 'lat' ? 90 : 180;
    if (!Number.isFinite(v) || Math.abs(v) > max) return renderPlanFields();
    mutate((p) => {
      p.site[key] = v;
      p.site.timeZone = nearestCity(p.site.lat, p.site.lon).city.timeZone;   // nearest listed city's clock
    });
  });
}
$('#ceiling').addEventListener('change', (ev) => {
  const v = parseLen(ev.target.value, state.plan.displayUnits);
  const tallest = Math.max(0, ...state.plan.windows.map((w) => w.head));
  if (!(v >= 1.8 && v <= 12)) { status('Ceiling height needs to be between 6 and 39 feet (1.8 to 12 m).'); return renderPlanFields(); }
  if (v < tallest) { status(`A window reaches ${fmtLen(tallest, state.plan.displayUnits)}. Lower it before lowering the ceiling.`); return renderPlanFields(); }
  mutate((p) => { p.ceilingHeight = round(v); });
});
$('#units').addEventListener('click', (ev) => { const b = ev.target.closest('[data-units]'); if (b) mutate((p) => { p.displayUnits = b.dataset.units; }); });

$('#inspector').addEventListener('change', (ev) => {
  const key = ev.target.dataset.key, s = state.sel; if (!key || !s) return;
  const p = state.plan, units = p.displayUnits;
  const list = { window: 'windows', room: 'rooms', obstruction: 'obstructions' }[s.type];
  const cur = p[list].find((x) => x.id === s.id);
  if (key === 'name') { const v = ev.target.value.trim(); if (v) mutate((pl) => { pl[list].find((x) => x.id === s.id).name = v; }); return; }
  const v = round(parseLen(ev.target.value, units));
  const next = { ...cur, [key]: v };
  let problem = '';
  if (!Number.isFinite(v) || v < 0) problem = 'Enter a height, for example 3 or 7\' 2.';
  else if (s.type === 'window' && next.head <= next.sill) problem = 'The top of the window has to be above the sill.';
  else if (s.type === 'window' && next.head > p.ceilingHeight) problem = `The window can't be taller than the ceiling (${fmtLen(p.ceilingHeight, units)}).`;
  if (problem) { status(problem); return renderInspector(); }
  mutate((pl) => { pl[list].find((x) => x.id === s.id)[key] = v; });
});
$('#inspector').addEventListener('click', (ev) => { if (ev.target.dataset.act === 'delete') removeSelected(); });

// save, export, import
$('#save').addEventListener('click', () => {
  const all = savedPlans(); all[state.plan.name] = serialize(state.plan);
  try { localStorage.setItem(STORE_PLANS, JSON.stringify(all)); status(`Saved “${state.plan.name}” on this device.`); }
  catch { status('This browser\'s storage is full. Export the plan as JSON instead.'); }
  renderPlanFields();
});
$('#deletePlan').addEventListener('click', () => {
  const all = savedPlans(); delete all[state.plan.name];
  localStorage.setItem(STORE_PLANS, JSON.stringify(all));
  status(`Deleted the saved copy of “${state.plan.name}”. The plan on screen is unchanged.`);
  renderPlanFields();
});
$('#export').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([serialize(state.plan)], { type: 'application/json' }));
  a.download = `${state.plan.name.replace(/[^\w-]+/g, '-').toLowerCase() || 'plan'}.heliodon.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  status('Exported.');
});
$('#import').addEventListener('click', () => $('#importFile').click());
$('#importFile').addEventListener('change', async (ev) => {
  const file = ev.target.files[0]; ev.target.value = '';
  if (!file) return;
  try { if (setPlan(deserialize(await file.text()))) status(`Opened “${state.plan.name}”.`); }
  catch (e) { status(`That file can't be opened: ${e.message}`); }
});

function blankPlan(name) {
  const { site, displayUnits } = state.plan;
  return { version: 1, name, site: { ...site }, northDeg: 0, ceilingHeight: 2.7, displayUnits, walls: [], windows: [], rooms: [], obstructions: [], underlay: { dataUrl: null, metersPerPixel: 0.01, offset: [0, 0] } };
}
$('#blank').addEventListener('click', () => { if (setPlan(blankPlan('Untitled plan'))) { setTool('wall'); status('Blank plan. Draw the walls, cut windows into them, then outline each room.'); } });

function traceImage(file) {
  if (!file || !/^image\/(png|jpeg)$/.test(file.type)) return status('Use a PNG or JPG image of the floor plan.');
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const plan = blankPlan(file.name.replace(/\.\w+$/, '') || 'Traced plan');
      const mpp = 12 / img.naturalWidth;   // starts 12 m wide until the Scale tool sets the truth
      plan.underlay = { dataUrl: reader.result, metersPerPixel: mpp, offset: [0, img.naturalHeight * mpp] };
      state.underlayImg = img;
      if (setPlan(plan)) { setTool('scale'); status('Image placed. Set the scale first: click two points whose real distance you know.'); }
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}
$('#addImage').addEventListener('click', () => $('#imageFile').click());
$('#imageFile').addEventListener('change', (ev) => { traceImage(ev.target.files[0]); ev.target.value = ''; });
table.addEventListener('dragover', (ev) => { ev.preventDefault(); table.classList.add('dropping'); });
table.addEventListener('dragleave', () => table.classList.remove('dropping'));
table.addEventListener('drop', (ev) => { ev.preventDefault(); table.classList.remove('dropping'); traceImage(ev.dataTransfer.files[0]); });

// livability sheet
function sheetOptions() {
  const saved = savedPlans(), cur = state.plan.name;
  const opts = ['<option value="">Nothing, show this plan alone</option>'];
  presets.forEach((p, i) => { if (p.name !== cur) opts.push(`<option value="p:${i}">${esc(p.name)}</option>`); });
  for (const n of Object.keys(saved)) if (n !== cur) opts.push(`<option value="s:${esc(n)}">${esc(n)} (saved)</option>`);
  return opts.join('');
}
function drawSheet() {
  const v = $('#sheetB').value;
  let other = null;
  if (v.startsWith('p:')) other = validatePlan(clone(presets[Number(v.slice(2))])).plan;
  else if (v.startsWith('s:')) other = deserialize(savedPlans()[v.slice(2)]);
  renderSheet($('#sheetBody'), state.plan, other, year(), state.plan.displayUnits);
}
$('#openSheet').addEventListener('click', () => {
  if (!state.plan.rooms.length) return status('Outline at least one room first. The sheet scores rooms.');
  const sel = $('#sheetB'), keep = sel.options.length ? sel.value : null;
  sel.innerHTML = sheetOptions();
  sel.value = [...sel.options].some((o) => o.value === keep) ? keep : (sel.options[1] ? sel.options[1].value : '');
  $('#sheet').showModal();
  drawSheet();
});
$('#sheetB').addEventListener('change', drawSheet);
$('#closeSheet').addEventListener('click', () => $('#sheet').close());
$('#printSheet').addEventListener('click', () => window.print());

// ── start ─────────────────────────────────────────────────────
new ResizeObserver(resize).observe(table);
let start = null;
try { const cur = localStorage.getItem(STORE_CURRENT); if (cur) start = deserialize(cur); } catch { start = null; }
setPlan(start || clone(presets[0]));
resize();
document.fonts.ready.then(draw);
