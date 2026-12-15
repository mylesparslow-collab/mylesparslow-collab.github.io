// Plan validation, normalisation and (de)serialisation. See docs/CONTRACT.md.

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const isPoint = (p) => Array.isArray(p) && p.length === 2 && isNum(p[0]) && isNum(p[1]);

export function validatePlan(json) {
  const errors = [];
  if (json === null || typeof json !== 'object' || Array.isArray(json)) {
    return { ok: false, errors: ['The plan must be a JSON object.'] };
  }
  let plan;
  try {
    plan = JSON.parse(JSON.stringify(json));
  } catch {
    return { ok: false, errors: ['The plan could not be copied; it must contain only plain JSON values.'] };
  }

  if (plan.version === undefined) plan.version = 1;
  else if (plan.version !== 1) errors.push(`Plan version ${JSON.stringify(plan.version)} is not supported; this app reads version 1.`);

  plan.name ??= 'Untitled plan';
  if (plan.northDeg === undefined) plan.northDeg = 0;
  if (!isNum(plan.northDeg)) errors.push('northDeg must be a number of degrees.');
  if (plan.ceilingHeight === undefined) plan.ceilingHeight = 2.7;
  if (!isNum(plan.ceilingHeight) || plan.ceilingHeight <= 0) errors.push('ceilingHeight must be a positive number of metres.');
  if (plan.displayUnits === undefined) plan.displayUnits = 'imperial';
  if (plan.displayUnits !== 'imperial' && plan.displayUnits !== 'metric') errors.push('displayUnits must be "imperial" or "metric".');

  const site = plan.site;
  if (site === undefined || site === null || typeof site !== 'object') {
    errors.push('The plan has no site: add a latitude and longitude so the sun can be placed.');
  } else {
    if (!isNum(site.lat)) errors.push('Site latitude is missing or not a finite number.');
    else if (site.lat < -90 || site.lat > 90) errors.push(`Site latitude ${site.lat} is outside -90 to 90 degrees.`);
    if (!isNum(site.lon)) errors.push('Site longitude is missing or not a finite number.');
    else if (site.lon < -180 || site.lon > 180) errors.push(`Site longitude ${site.lon} is outside -180 to 180 degrees.`);
    if (site.timeZone === undefined) site.timeZone = 'UTC';
    else if (typeof site.timeZone !== 'string' || !site.timeZone) errors.push('Site timeZone must be a time zone name such as "America/New_York".');
  }

  for (const key of ['walls', 'windows', 'rooms', 'obstructions']) {
    if (plan[key] === undefined) plan[key] = [];
    else if (!Array.isArray(plan[key])) {
      errors.push(`${key} must be a list.`);
      plan[key] = [];
    }
  }

  const checkIds = (list, label) => {
    const seen = new Set();
    list.forEach((item, i) => {
      if (item === null || typeof item !== 'object') {
        errors.push(`${label} ${i + 1} is not an object.`);
        return;
      }
      if (typeof item.id !== 'string' || !item.id) errors.push(`${label} ${i + 1} has no id.`);
      else if (seen.has(item.id)) errors.push(`Two ${label}s share the id "${item.id}".`);
      else seen.add(item.id);
    });
  };
  const segmentOk = (item, label) => {
    const name = `${label} "${item.id ?? '?'}"`;
    if (!isPoint(item.a) || !isPoint(item.b)) {
      errors.push(`${name} needs two end points with finite x and y.`);
      return false;
    }
    return true;
  };

  checkIds(plan.walls, 'wall');
  checkIds(plan.windows, 'window');
  checkIds(plan.rooms, 'room');
  checkIds(plan.obstructions, 'obstruction');

  for (const w of plan.walls) if (w && typeof w === 'object') segmentOk(w, 'Wall');
  for (const w of plan.windows) {
    if (!w || typeof w !== 'object') continue;
    segmentOk(w, 'Window');
    const name = `Window "${w.id ?? '?'}"`;
    if (!isNum(w.sill) || !isNum(w.head)) errors.push(`${name} needs numeric sill and head heights.`);
    else {
      if (w.sill < 0) errors.push(`${name} has a sill below the floor.`);
      if (w.head <= w.sill) errors.push(`${name} has its head (${w.head} m) at or below its sill (${w.sill} m).`);
      if (isNum(plan.ceilingHeight) && w.head > plan.ceilingHeight) {
        errors.push(`${name} has its head (${w.head} m) above the ceiling (${plan.ceilingHeight} m).`);
      }
    }
  }
  for (const r of plan.rooms) {
    if (!r || typeof r !== 'object') continue;
    const name = `Room "${r.id ?? '?'}"`;
    if (!Array.isArray(r.polygon) || r.polygon.length < 3) errors.push(`${name} needs at least 3 corner points.`);
    else if (!r.polygon.every(isPoint)) errors.push(`${name} has a corner point that is not a finite x, y pair.`);
  }
  for (const o of plan.obstructions) {
    if (!o || typeof o !== 'object') continue;
    segmentOk(o, 'Obstruction');
    if (!isNum(o.height) || o.height <= 0) errors.push(`Obstruction "${o.id ?? '?'}" needs a positive height in metres.`);
  }

  const u = plan.underlay && typeof plan.underlay === 'object' ? plan.underlay : {};
  plan.underlay = {
    dataUrl: null,
    metersPerPixel: 0.01,
    offset: [0, 0],
    ...u,
  };
  if (!isNum(plan.underlay.metersPerPixel) || plan.underlay.metersPerPixel <= 0) errors.push('underlay.metersPerPixel must be a positive number.');
  if (!isPoint(plan.underlay.offset)) errors.push('underlay.offset must be an [x, y] pair.');

  return errors.length ? { ok: false, errors } : { ok: true, plan };
}

/** Metres per image pixel, from two clicked pixel points a known distance apart. */
export function metersPerPixel(p1, p2, knownMeters) {
  const px = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
  if (!(px > 0)) throw new Error('The two calibration points are in the same place; pick two different points.');
  if (!(knownMeters > 0) || !Number.isFinite(knownMeters)) throw new Error('The known distance must be a positive number of metres.');
  return knownMeters / px;
}

export function serialize(plan) {
  return JSON.stringify(plan, null, 2);
}

export function deserialize(text) {
  let json;
  try {
    json = JSON.parse(text);
  } catch (e) {
    throw new Error(`This file is not valid JSON (${e.message}).`);
  }
  const result = validatePlan(json);
  if (!result.ok) throw new Error(`This is not a valid plan: ${result.errors.join(' ')}`);
  return result.plan;
}
