// Draws a plan onto a 2D canvas. Used for the drafting table and the sheet's small maps.
import { fmtLen, fmtArea } from './time.js';
import { polygonArea } from './analysis.js';

export const C = {
  paper: '#e7eae4', grid: '#d6dad2', ink: '#1f2327', pencil: '#646b64',
  shade: '#d3d7cf', night: '#b4b9b2', sun: '#ffd24a', glass: '#ffffff', select: '#b25600',
};

const STOPS = [[0, [201, 206, 198]], [0.3, [236, 229, 176]], [2, [255, 221, 102]], [5, [255, 174, 31]], [8, [217, 95, 2]]];
export function heatColor(h) {
  if (h <= 0) return 'rgb(201,206,198)';
  for (let i = 1; i < STOPS.length; i++) {
    if (h <= STOPS[i][0]) {
      const [h0, c0] = STOPS[i - 1], [h1, c1] = STOPS[i];
      const t = (h - h0) / (h1 - h0);
      return `rgb(${c0.map((v, k) => Math.round(v + (c1[k] - v) * t)).join(',')})`;
    }
  }
  return 'rgb(217,95,2)';
}

// The point inside a polygon that is farthest from its edges, on a coarse sample.
function labelPoint(poly) {
  const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  let best = [(x0 + x1) / 2, (y0 + y1) / 2], bestD = -1;
  const N = 16;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const x = x0 + ((i + 0.5) / N) * (x1 - x0), y = y0 + ((j + 0.5) / N) * (y1 - y0);
    let inside = false, d = Infinity;
    for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
      const [xa, ya] = poly[a], [xb, yb] = poly[b];
      if ((ya > y) !== (yb > y) && x < ((xb - xa) * (y - ya)) / (yb - ya) + xa) inside = !inside;
      const dx = xb - xa, dy = yb - ya, t = Math.max(0, Math.min(1, ((x - xa) * dx + (y - ya) * dy) / (dx * dx + dy * dy || 1)));
      // widen the horizontal distance so a two-line label fits
      d = Math.min(d, Math.hypot((x - xa - dx * t) * 0.6, y - ya - dy * t));
    }
    if (inside && d > bestD) { bestD = d; best = [x, y]; }
  }
  return best;
}

export function planBounds(plan, withNeighbours = false) {
  const pts = [];
  if (withNeighbours) for (const o of plan.obstructions) pts.push(o.a, o.b);
  for (const s of [...plan.walls, ...plan.windows]) pts.push(s.a, s.b);
  for (const r of plan.rooms) pts.push(...r.polygon);
  if (!pts.length) {
    const u = plan.underlay;
    if (u && u.dataUrl && u.w) return { x0: u.offset[0], y0: u.offset[1] - u.h * u.metersPerPixel, x1: u.offset[0] + u.w * u.metersPerPixel, y1: u.offset[1] };
    return { x0: 0, y0: 0, x1: 10, y1: 8 };
  }
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}

export function fitCamera(plan, W, H, margin = 0.2) {
  const b = planBounds(plan, margin >= 0.2);
  const w = Math.max(b.x1 - b.x0, 1), h = Math.max(b.y1 - b.y0, 1);
  return { cx: (b.x0 + b.x1) / 2, cy: (b.y0 + b.y1) / 2, s: Math.min(W / (w * (1 + 2 * margin)), H / (h * (1 + 2 * margin))) };
}

function mix(a, b, t) {
  const pa = a.match(/\w\w/g).map((h) => parseInt(h, 16)), pb = b.match(/\w\w/g).map((h) => parseInt(h, 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(',')})`;
}

/**
 * opts: { sun, patches, grid, sel, draft, cursor, underlayImg, units, mini, tool, hoverWall }
 * `grid` draws sun hours; otherwise `patches` draws the light on the floor right now.
 */
export function drawPlan(ctx, W, H, cam, plan, opts = {}) {
  const X = (x) => W / 2 + (x - cam.cx) * cam.s;
  const Y = (y) => H / 2 - (y - cam.cy) * cam.s;
  const path = (pts, close) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
    if (close) ctx.closePath();
  };
  const seg = (s) => { ctx.beginPath(); ctx.moveTo(X(s.a[0]), Y(s.a[1])); ctx.lineTo(X(s.b[0]), Y(s.b[1])); ctx.stroke(); };
  const isSel = (type, id) => opts.sel && opts.sel.type === type && opts.sel.id === id;
  const up = opts.sun ? opts.sun.elevationDeg : 45;
  const daylight = Math.max(0, Math.min(1, (up + 6) / 12));

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = C.paper;
  ctx.fillRect(0, 0, W, H);

  if (!opts.mini) {
    // 1 m drafting grid
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    const step = cam.s < 14 ? 5 : 1;
    const x0 = cam.cx - W / 2 / cam.s, x1 = cam.cx + W / 2 / cam.s, y0 = cam.cy - H / 2 / cam.s, y1 = cam.cy + H / 2 / cam.s;
    ctx.beginPath();
    for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) { ctx.moveTo(Math.round(X(x)) + 0.5, 0); ctx.lineTo(Math.round(X(x)) + 0.5, H); }
    for (let y = Math.ceil(y0 / step) * step; y <= y1; y += step) { ctx.moveTo(0, Math.round(Y(y)) + 0.5); ctx.lineTo(W, Math.round(Y(y)) + 0.5); }
    ctx.stroke();
  }

  const u = plan.underlay;
  if (opts.underlayImg && u && u.dataUrl) {
    ctx.globalAlpha = 0.6;
    ctx.drawImage(opts.underlayImg, X(u.offset[0]), Y(u.offset[1]), opts.underlayImg.naturalWidth * u.metersPerPixel * cam.s, opts.underlayImg.naturalHeight * u.metersPerPixel * cam.s);
    ctx.globalAlpha = 1;
  }

  // floors, in shade
  const floor = opts.grid ? '#c9cec6' : mix(C.night.slice(1), C.shade.slice(1), daylight);
  for (const r of plan.rooms) {
    path(r.polygon, true);
    ctx.fillStyle = floor;
    ctx.globalAlpha = opts.underlayImg ? 0.55 : 1;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  if (opts.grid) {
    const g = opts.grid, cs = g.cellSize * cam.s;
    for (let row = 0; row < g.rows; row++) {
      for (let col = 0; col < g.cols; col++) {
        const i = row * g.cols + col;
        if (!g.mask[i] || g.hours[i] <= 0) continue;
        ctx.fillStyle = heatColor(g.hours[i]);
        ctx.fillRect(X(g.origin[0] + col * g.cellSize), Y(g.origin[1] + (row + 1) * g.cellSize), cs + 0.6, cs + 0.6);
      }
    }
  } else if (opts.patches && opts.patches.length) {
    ctx.fillStyle = C.sun;
    ctx.beginPath();
    for (const poly of opts.patches) {
      poly.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
      ctx.closePath();
    }
    ctx.fill();
  }

  // neighbours
  for (const o of plan.obstructions) {
    ctx.strokeStyle = isSel('obstruction', o.id) ? C.select : C.pencil;
    ctx.lineWidth = opts.mini ? 3 : 7;
    ctx.setLineDash(opts.mini ? [4, 3] : [10, 5]);
    seg(o);
    ctx.setLineDash([]);
    if (!opts.mini) {
      ctx.fillStyle = C.pencil; ctx.font = '500 12px "Instrument Sans", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(`Neighbour, ${fmtLen(o.height, opts.units)} tall`, X((o.a[0] + o.b[0]) / 2), Y((o.a[1] + o.b[1]) / 2) - 9);
    }
  }

  // walls
  const wallW = opts.mini ? Math.max(1.5, 0.14 * cam.s) : Math.max(3.5, 0.15 * cam.s);
  ctx.lineCap = 'square';
  for (const w of plan.walls) {
    ctx.strokeStyle = isSel('wall', w.id) ? C.select : C.ink;
    ctx.lineWidth = wallW;
    seg(w);
  }
  // windows: a pale band with a fine centre line
  ctx.lineCap = 'butt';
  for (const g of plan.windows) {
    ctx.strokeStyle = isSel('window', g.id) ? C.select : C.ink;
    ctx.lineWidth = wallW; seg(g);
    ctx.strokeStyle = C.glass; ctx.lineWidth = Math.max(1, wallW - 2.4); seg(g);
    ctx.strokeStyle = isSel('window', g.id) ? C.select : C.ink; ctx.lineWidth = 1; seg(g);
  }

  if (!opts.mini) {
    ctx.textAlign = 'center';
    for (const r of plan.rooms) {
      const [cx, cy] = labelPoint(r.polygon);
      ctx.fillStyle = isSel('room', r.id) ? C.select : C.ink;
      ctx.font = '600 13px "Instrument Sans", sans-serif';
      ctx.fillText(r.name, X(cx), Y(cy));
      ctx.fillStyle = C.pencil;
      ctx.font = '400 11px "JetBrains Mono", monospace';
      ctx.fillText(fmtArea(polygonArea(r.polygon), opts.units), X(cx), Y(cy) + 15);
      if (isSel('room', r.id)) { path(r.polygon, true); ctx.strokeStyle = C.select; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]); }
    }

    // where the sun is, at the edge of the table
    if (opts.sun && opts.sun.elevationDeg > 0 && !opts.grid) {
      const phi = ((opts.sun.azimuthDeg - plan.northDeg) * Math.PI) / 180;
      const R = Math.min(W, H) / 2 - 30;
      const sx = W / 2 + Math.sin(phi) * R, sy = H / 2 - Math.cos(phi) * R;
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.setLineDash([2, 5]);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - Math.sin(phi) * 70, sy + Math.cos(phi) * 70); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(sx, sy, 10, 0, Math.PI * 2);
      ctx.fillStyle = C.sun; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.3; ctx.stroke();
    }

    // work in progress
    const d = opts.draft;
    if (d && d.length) {
      const pts = opts.cursor ? [...d, opts.cursor] : d;
      path(pts, false);
      ctx.strokeStyle = C.select; ctx.lineWidth = 2; ctx.setLineDash(opts.tool === 'wall' ? [] : [6, 4]); ctx.stroke(); ctx.setLineDash([]);
      for (const [x, y] of d) { ctx.fillStyle = C.select; ctx.fillRect(X(x) - 3, Y(y) - 3, 6, 6); }
      if (opts.cursor && pts.length >= 2) {
        const a = pts[pts.length - 2], b = pts[pts.length - 1];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        ctx.font = '500 12px "JetBrains Mono", monospace'; ctx.fillStyle = C.select; ctx.textAlign = 'left';
        ctx.fillText(fmtLen(len, opts.units), X(b[0]) + 10, Y(b[1]) - 10);
      }
    }
    if (opts.cursor && opts.tool && opts.tool !== 'select') {
      ctx.strokeStyle = C.select; ctx.lineWidth = 1;
      const cx = X(opts.cursor[0]), cy = Y(opts.cursor[1]);
      ctx.beginPath(); ctx.moveTo(cx - 8, cy); ctx.lineTo(cx + 8, cy); ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy + 8); ctx.stroke();
    }
  }
}
