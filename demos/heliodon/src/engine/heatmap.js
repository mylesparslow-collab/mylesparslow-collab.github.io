import { solarPosition } from './solar.js';
import { makeLitTester } from './raycast.js';

function inPolygon(poly, x, y) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Direct sun hours per floor cell, integrated from dateUTC over durationHours. */
export function sunHoursGrid(plan, { dateUTC, durationHours = 24, cellSize = 0.25, stepMinutes = 10 } = {}) {
  const rooms = plan.rooms || [];
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const r of rooms) {
    for (const [x, y] of r.polygon) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  if (!rooms.length) {
    return { origin: [0, 0], cols: 0, rows: 0, cellSize, hours: new Float32Array(0), mask: new Uint8Array(0) };
  }
  const cols = Math.max(1, Math.ceil((maxX - minX) / cellSize - 1e-9));
  const rows = Math.max(1, Math.ceil((maxY - minY) / cellSize - 1e-9));
  const hours = new Float32Array(cols * rows);
  const mask = new Uint8Array(cols * rows);
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = minX + (c + 0.5) * cellSize;
      const y = minY + (r + 0.5) * cellSize;
      if (rooms.some((room) => inPolygon(room.polygon, x, y))) {
        const idx = r * cols + c;
        mask[idx] = 1;
        cells.push(idx, x, y);
      }
    }
  }
  const steps = Math.round((durationHours * 60) / stepMinutes);
  const add = stepMinutes / 60;
  const { lat, lon } = plan.site;
  const t0 = dateUTC.getTime();
  for (let k = 0; k < steps; k++) {
    const sun = solarPosition(new Date(t0 + k * stepMinutes * 60000), lat, lon);
    if (sun.elevationDeg <= 0) continue;
    const lit = makeLitTester(plan, sun);
    for (let i = 0; i < cells.length; i += 3) {
      if (lit(cells[i + 1], cells[i + 2])) hours[cells[i]] += add;
    }
  }
  return { origin: [minX, minY], cols, rows, cellSize, hours, mask };
}

/** Per-room statistics over a grid from sunHoursGrid. */
export function roomScores(plan, grid) {
  const { origin, cols, rows, cellSize, hours } = grid;
  return (plan.rooms || []).map((room) => {
    let cells = 0;
    let total = 0;
    let lit = 0;
    let dead = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = origin[0] + (c + 0.5) * cellSize;
        const y = origin[1] + (r + 0.5) * cellSize;
        if (!inPolygon(room.polygon, x, y)) continue;
        const h = hours[r * cols + c];
        cells++;
        total += h;
        if (h >= 2 - 1e-6) lit++;
        if (h === 0) dead++;
      }
    }
    return {
      roomId: room.id,
      name: room.name,
      cells,
      meanHours: cells ? total / cells : 0,
      litFraction: cells ? lit / cells : 0,
      deadFraction: cells ? dead / cells : 0,
    };
  });
}
