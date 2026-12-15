// Year-round numbers for one plan: winter and summer sun-hour grids, per-room
// scores and plain-language flags. Shared by the side panel and the sheet.
import { solarPosition } from '../engine/solar.js';
import { sunDepth } from '../engine/raycast.js';
import { sunHoursGrid, roomScores } from '../engine/heatmap.js';
import { localToUTC, seasonDate } from './time.js';

export const ADEQUATE_HOURS = 2.0;   // DECISIONS.md: daylight-adequacy threshold
const ADEQUATE_SHARE = 0.1;          // share of a room's floor that must reach it
const LATE_START_MIN = 15 * 60;      // "late afternoon" starts at 3 pm local
const HOT_LATE_HOURS = 1.0;

function gridMean(grid) {
  let sum = 0, n = 0, lit = 0;
  for (let i = 0; i < grid.hours.length; i++) {
    if (!grid.mask[i]) continue;
    n++; sum += grid.hours[i];
    if (grid.hours[i] >= ADEQUATE_HOURS) lit++;
  }
  return { mean: n ? sum / n : 0, share: n ? lit / n : 0 };
}

export function polygonArea(poly) {
  let a = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a) / 2;
}

export function analyze(plan, year) {
  const { lat, lon, timeZone } = plan.site;
  const day = (season, startMin = 0, hours = 24) => sunHoursGrid(plan, {
    dateUTC: new Date(localToUTC(seasonDate(season, year, lat), startMin, timeZone)),
    durationHours: hours,
  });
  const winter = day('winter'), summer = day('summer');
  const late = day('summer', LATE_START_MIN, 24 - LATE_START_MIN / 60);
  const byId = (scores) => new Map(scores.map((s) => [s.roomId, s]));
  const w = byId(roomScores(plan, winter)), s = byId(roomScores(plan, summer)), l = byId(roomScores(plan, late));

  // Deepest the winter sun reaches in through any window, sampled through the day.
  let reach = 0;
  const winterDate = seasonDate('winter', year, lat);
  for (let m = 0; m < 1440; m += 10) {
    const sun = solarPosition(new Date(localToUTC(winterDate, m, timeZone)), lat, lon);
    if (sun.elevationDeg <= 0) continue;
    for (const win of plan.windows) reach = Math.max(reach, sunDepth(plan, win.id, sun));
  }

  const rooms = plan.rooms.map((room) => {
    const rw = w.get(room.id), rs = s.get(room.id), rl = l.get(room.id);
    const flags = [];
    if (!rw || rw.meanHours === 0) flags.push({ kind: 'bad', text: 'No direct sun in winter' });
    else if (rw.litFraction < ADEQUATE_SHARE) flags.push({ kind: 'bad', text: 'Only a sliver of winter sun' });
    else flags.push({ kind: 'good', text: `Sunlit in winter: ${Math.round(rw.litFraction * 100)}% of the floor gets ${ADEQUATE_HOURS}+ hours` });
    if (rl && rl.meanHours >= HOT_LATE_HOURS) flags.push({ kind: 'bad', text: 'Strong late-afternoon sun in summer: expect heat and glare' });
    if (rs && rs.deadFraction > 0.85 && rw && rw.deadFraction > 0.85) flags.push({ kind: 'bad', text: 'Most of the floor never sees the sun' });
    return {
      id: room.id, name: room.name, area: polygonArea(room.polygon),
      winterMean: rw ? rw.meanHours : 0, summerMean: rs ? rs.meanHours : 0, lateMean: rl ? rl.meanHours : 0,
      flags,
    };
  });

  return {
    winter: { grid: winter, ...gridMean(winter) },
    summer: { grid: summer, ...gridMean(summer) },
    reach,
    area: rooms.reduce((a, r) => a + r.area, 0),
    rooms,
  };
}
