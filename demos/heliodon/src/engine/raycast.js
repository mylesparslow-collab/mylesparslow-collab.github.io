// Direct-beam light model (docs/CONTRACT.md). Plan space: metres, x right, y up.

const EPS = 1e-9;
const SLIVER = 0.05; // target sliver width along a window, metres
const rad = (d) => (d * Math.PI) / 180;

const WALL = 0;
const WINDOW = 1;
const OBSTRUCTION = 2;

function sunHorizontal(plan, sun) {
  const phi = rad(sun.azimuthDeg - (plan.northDeg ?? 0));
  return [Math.sin(phi), Math.cos(phi)];
}

function toSeg(type, o) {
  const dx = o.b[0] - o.a[0];
  const dy = o.b[1] - o.a[1];
  return { type, ref: o, ax: o.a[0], ay: o.a[1], dx, dy, len: Math.hypot(dx, dy), sill: o.sill, head: o.head, H: o.height };
}

function buildSegments(plan) {
  const segs = [];
  for (const w of plan.walls || []) segs.push(toSeg(WALL, w));
  for (const w of plan.windows || []) segs.push(toSeg(WINDOW, w));
  for (const o of plan.obstructions || []) segs.push(toSeg(OBSTRUCTION, o));
  return segs.filter((g) => g.len > 1e-12);
}

// Intersect the line P + t*s (s unit) with segment g. Writes t values to out, returns how many.
// ray=true: only t >= 0 counts (values clamped to 0). A segment lying along the ray yields its
// near and far ends. Endpoints are inclusive, so a ray through a shared vertex hits both segments.
function cross(px, py, sx, sy, g, out, ray) {
  const wx = g.ax - px;
  const wy = g.ay - py;
  const denom = sx * g.dy - sy * g.dx;
  if (Math.abs(denom) > 1e-12 * g.len) {
    const t = (wx * g.dy - wy * g.dx) / denom;
    const u = (wx * sy - wy * sx) / denom;
    const eu = EPS / g.len;
    if (u < -eu || u > 1 + eu) return 0;
    if (ray) {
      if (t < -EPS) return 0;
      out[0] = t < 0 ? 0 : t;
    } else out[0] = t;
    return 1;
  }
  if (Math.abs(wx * sy - wy * sx) > EPS) return 0; // parallel, not collinear
  const ta = wx * sx + wy * sy;
  const tb = ta + g.dx * sx + g.dy * sy;
  const lo = Math.min(ta, tb);
  const hi = Math.max(ta, tb);
  if (ray) {
    if (hi < -EPS) return 0;
    out[0] = lo < 0 ? 0 : lo;
    out[1] = hi < 0 ? 0 : hi;
  } else {
    out[0] = lo;
    out[1] = hi;
  }
  return 2;
}

/** Returns a function (x, y) => boolean for one plan and sun position. */
export function makeLitTester(plan, sun) {
  const el = sun.elevationDeg;
  if (!(el > 0)) return () => false;
  const [sx, sy] = sunHorizontal(plan, sun);
  const tanEl = Math.tan(rad(el));
  const ceil = plan.ceilingHeight ?? 2.7;
  const segs = buildSegments(plan);
  const out = [0, 0];
  return (x, y) => {
    let seen = false;
    for (let i = 0; i < segs.length; i++) {
      const g = segs[i];
      const n = cross(x, y, sx, sy, g, out, true);
      for (let k = 0; k < n; k++) {
        const h = out[k] * tanEl;
        if (g.type === WALL) {
          if (h < ceil - EPS) return false;
        } else if (g.type === WINDOW) {
          if (h < g.sill - EPS) return false;
          if (h <= g.head + EPS) {
            if (h < ceil - EPS) seen = true;
          } else if (h < ceil - EPS) return false; // header above the glass
        } else if (h <= g.H) return false;
      }
    }
    return seen;
  };
}

export function isLit(plan, [x, y], sun) {
  return makeLitTester(plan, sun)(x, y);
}

// ---- sunPatches ----

// Heights z at which light may enter a sliver centred at Q (on window `win`), as [z1, z2] intervals.
// A segment crossed at signed distance sigma along the sun direction is met by the ray at height
// z + sigma*tanEl, which must avoid that segment's blocked band.
function allowedHeights(prep, win, qx, qy) {
  const { segs, sx, sy, tanEl, ceil } = prep;
  const lo = Math.max(win.sill, 0);
  const hi = Math.min(win.head, ceil);
  if (hi - lo < EPS) return [];
  const blocked = [];
  const out = [0, 0];
  for (const g of segs) {
    if (g === win.seg) continue;
    const n = cross(qx, qy, sx, sy, g, out, false);
    for (let k = 0; k < n; k++) {
      const off = -out[k] * tanEl;
      if (g.type === WALL) blocked.push([off, ceil + off]);
      else if (g.type === WINDOW) {
        blocked.push([off, g.sill + off]);
        blocked.push([g.head + off, ceil + off]);
      } else blocked.push([off, g.H + off]);
    }
  }
  blocked.sort((p, q) => p[0] - q[0]);
  const res = [];
  let cur = lo;
  for (const [b1, b2] of blocked) {
    if (b2 <= cur) continue;
    if (b1 >= hi) break;
    if (b1 > cur) res.push([cur, b1]);
    cur = Math.max(cur, b2);
    if (cur >= hi) break;
  }
  if (cur < hi) res.push([cur, hi]);
  return res.filter(([a, b]) => b - a > 1e-9);
}

function sameIntervals(p, q) {
  if (p.length !== q.length) return false;
  for (let i = 0; i < p.length; i++) {
    if (Math.abs(p[i][0] - q[i][0]) > 1e-9 || Math.abs(p[i][1] - q[i][1]) > 1e-9) return false;
  }
  return true;
}

// Unclipped parallelograms of floor lit through one window (may extend outside rooms).
function windowQuads(prep, win) {
  const { sx, sy, tanEl } = prep;
  const g = win.seg;
  if (Math.abs(sx * g.dy - sy * g.dx) / g.len < 1e-6) return []; // beam grazes the window
  const n = Math.max(1, Math.ceil(g.len / SLIVER));
  const quads = [];
  const flush = (i0, i1, ints) => {
    const ax = g.ax + (g.dx * i0) / n;
    const ay = g.ay + (g.dy * i0) / n;
    const bx = g.ax + (g.dx * i1) / n;
    const by = g.ay + (g.dy * i1) / n;
    for (const [z1, z2] of ints) {
      const d1 = z1 / tanEl;
      const d2 = z2 / tanEl;
      quads.push([
        [ax - sx * d1, ay - sy * d1],
        [bx - sx * d1, by - sy * d1],
        [bx - sx * d2, by - sy * d2],
        [ax - sx * d2, ay - sy * d2],
      ]);
    }
  };
  let runStart = 0;
  let runInts = null;
  for (let i = 0; i < n; i++) {
    const f = (i + 0.5) / n;
    const ints = allowedHeights(prep, win, g.ax + g.dx * f, g.ay + g.dy * f);
    if (runInts && !sameIntervals(runInts, ints)) {
      flush(runStart, i, runInts);
      runStart = i;
    }
    runInts = ints;
  }
  flush(runStart, n, runInts);
  return quads;
}

function area(poly) {
  let a = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i];
    const q = poly[(i + 1) % poly.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
}

// Sutherland-Hodgman: clip `subject` (any simple polygon) by convex polygon `clip`.
function clipByConvex(subject, clip) {
  const sign = area(clip) >= 0 ? 1 : -1;
  let poly = subject;
  for (let i = 0; i < clip.length && poly.length; i++) {
    const a = clip[i];
    const b = clip[(i + 1) % clip.length];
    const side = (p) => sign * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
    const next = [];
    for (let j = 0; j < poly.length; j++) {
      const p = poly[j];
      const q = poly[(j + 1) % poly.length];
      const sp = side(p);
      const sq = side(q);
      if (sp >= 0) next.push(p);
      if ((sp > 0 && sq < 0) || (sp < 0 && sq > 0)) {
        const f = sp / (sp - sq);
        next.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]);
      }
    }
    poly = next;
  }
  return poly;
}

function prepare(plan, sun) {
  if (!(sun.elevationDeg > 0)) return null;
  const [sx, sy] = sunHorizontal(plan, sun);
  const segs = buildSegments(plan);
  return {
    segs,
    sx,
    sy,
    tanEl: Math.tan(rad(sun.elevationDeg)),
    ceil: plan.ceilingHeight ?? 2.7,
    windows: segs.filter((g) => g.type === WINDOW).map((g) => ({ seg: g, id: g.ref.id, sill: g.sill, head: g.head })),
  };
}

function clippedWindowPatches(plan, prep, win) {
  const result = [];
  for (const quad of windowQuads(prep, win)) {
    for (const room of plan.rooms || []) {
      const piece = clipByConvex(room.polygon, quad);
      if (piece.length >= 3 && Math.abs(area(piece)) > 1e-9) result.push(piece);
    }
  }
  return result;
}

/** Lit floor polygons in plan space, clipped to the rooms. Empty when the sun is at or below the horizon. */
export function sunPatches(plan, sun) {
  const prep = prepare(plan, sun);
  if (!prep) return [];
  const all = [];
  for (const win of prep.windows) all.push(...clippedWindowPatches(plan, prep, win));
  return all;
}

/** Greatest distance, square to the window line, of any floor point lit through the window; 0 when dark. */
export function sunDepth(plan, windowId, sun) {
  const prep = prepare(plan, sun);
  if (!prep) return 0;
  const win = prep.windows.find((w) => w.id === windowId);
  if (!win) return 0;
  const g = win.seg;
  const nx = -g.dy / g.len;
  const ny = g.dx / g.len;
  let best = 0;
  for (const poly of clippedWindowPatches(plan, prep, win)) {
    for (const [x, y] of poly) best = Math.max(best, Math.abs((x - g.ax) * nx + (y - g.ay) * ny));
  }
  return best;
}
