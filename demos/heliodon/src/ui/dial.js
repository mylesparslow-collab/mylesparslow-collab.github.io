// The heliodon dial: a sun-path diagram seen from above, turned to match the
// plan, with the sun as a bead you drag along today's arc.
import { fmtClock } from './time.js';

const R = 112;          // horizon radius in viewBox units
const NS = 'http://www.w3.org/2000/svg';

export function createDial(host, { onTime }) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '-150 -146 300 292');
  svg.setAttribute('role', 'img');
  host.append(svg);

  let samples = [];      // [{ minutes, x, y, el }]
  let key = '';

  const project = (az, el, north) => {
    const a = ((az - north) * Math.PI) / 180;
    const r = (R * (90 - el)) / 90;
    return [r * Math.sin(a), -r * Math.cos(a)];
  };
  const arcPath = (pts) => {
    let d = '', pen = false;
    for (const p of pts) {
      if (p.el <= 0) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      pen = true;
    }
    return d;
  };

  function drag(ev) {
    const box = svg.getBoundingClientRect();
    const x = ((ev.clientX - box.left) / box.width) * 300 - 150;
    const y = ((ev.clientY - box.top) / box.height) * 292 - 146;
    let best = null, bestD = Infinity;
    for (const s of samples) {
      if (s.el < -1) continue;
      const d = (s.x - x) ** 2 + (s.y - y) ** 2;
      if (d < bestD) { bestD = d; best = s; }
    }
    if (best) onTime(best.minutes);
  }
  svg.addEventListener('pointerdown', (ev) => { svg.setPointerCapture(ev.pointerId); drag(ev); });
  svg.addEventListener('pointermove', (ev) => { if (svg.hasPointerCapture(ev.pointerId)) drag(ev); });

  /**
   * sunAt(dateStr, minutes) → { azimuthDeg, elevationDeg }
   * refs: [{ label, dateStr }] reference days drawn as dashed arcs
   */
  function update({ sunAt, dateStr, minutes, north, refs, siteKey }) {
    const k = `${siteKey}|${dateStr}|${north}`;
    if (k !== key) {
      key = k;
      const day = (ds, step) => {
        const out = [];
        for (let m = 0; m < 1440; m += step) {
          const s = sunAt(ds, m);
          const [x, y] = project(s.azimuthDeg, s.elevationDeg, north);
          out.push({ minutes: m, x, y, el: s.elevationDeg });
        }
        return out;
      };
      samples = day(dateStr, 5);
      const todayTop = samples.reduce((a, p) => (p.el > a.el ? p : a), samples[0]);
      let h = `<circle r="${R}" class="horizon"/><circle r="${(R * 2) / 3}" class="ring"/><circle r="${R / 3}" class="ring"/>`;
      for (const ref of refs) {
        const pts = day(ref.dateStr, 10);
        h += `<path d="${arcPath(pts)}" class="ref"/>`;
        const top = pts.reduce((a, p) => (p.el > a.el ? p : a), pts[0]);
        if (top.el > 0 && Math.abs(top.el - todayTop.el) > 9) {
          const out = Math.hypot(top.x, top.y) || 1;
          h += `<text x="${(top.x + (top.x / out) * 10).toFixed(1)}" y="${(top.y + (top.y / out) * 10 + 3).toFixed(1)}" text-anchor="middle" class="reflabel">${ref.label}</text>`;
        }
      }
      h += `<path d="${arcPath(samples)}" class="today"/>`;
      for (const s of samples) {
        if (s.minutes % 60 || s.el <= 0) continue;
        h += `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="1.9" class="tick"/>`;
        if ((s.minutes / 60) % 3 === 0) {
          const out = Math.hypot(s.x, s.y) || 1;
          const hr = s.minutes / 60;
          h += `<text x="${(s.x + (s.x / out) * 11).toFixed(1)}" y="${(s.y + (s.y / out) * 11 + 3).toFixed(1)}" text-anchor="middle">${((hr + 11) % 12) + 1}${hr < 12 ? 'a' : 'p'}</text>`;
        }
      }
      for (const [name, az] of [['N', 0], ['E', 90], ['S', 180], ['W', 270]]) {
        const a = ((az - north) * Math.PI) / 180;
        h += `<text x="${((R + 17) * Math.sin(a)).toFixed(1)}" y="${(-(R + 17) * Math.cos(a) + 4).toFixed(1)}" text-anchor="middle" class="card">${name}</text>`;
      }
      // the home, at the centre, drawn square to the plan
      h += '<rect x="-5" y="-5" width="10" height="10" class="house"/>';
      h += '<g id="dialSun"></g>';
      svg.innerHTML = h;
    }
    const s = sunAt(dateStr, minutes);
    const upNow = s.elevationDeg > 0;
    const [x, y] = project(s.azimuthDeg, Math.max(s.elevationDeg, -9), north);
    svg.querySelector('#dialSun').innerHTML =
      (upNow ? `<line x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="sunray"/>` : '') +
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" class="sundot${upNow ? '' : ' down'}"/>`;
    svg.setAttribute('aria-label', `Sun path. ${fmtClock(minutes)}, sun ${upNow ? `${Math.round(s.elevationDeg)} degrees above the horizon` : 'below the horizon'}.`);
  }

  return { update };
}
