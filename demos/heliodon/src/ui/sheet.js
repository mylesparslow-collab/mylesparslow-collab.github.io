// The Livability Sheet: one or two plans, winter and summer, side by side.
import { analyze, ADEQUATE_HOURS } from './analysis.js';
import { drawPlan, fitCamera } from './view.js';
import { fmtLen, fmtArea, windName } from './time.js';
import { nearestCity } from './cities.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function where(plan) {
  const { city, exact } = nearestCity(plan.site.lat, plan.site.lon);
  const place = exact ? city.name : `${plan.site.lat.toFixed(2)}°, ${plan.site.lon.toFixed(2)}°`;
  return `${place}. Top of the plan faces ${windName(plan.northDeg)}.`;
}

function column(plan, a, units, idx) {
  const flags = a.rooms.flatMap((r) => r.flags.map((f) => `<li class="${f.kind}"><b>${esc(r.name)}.</b> ${esc(f.text)}</li>`)).join('');
  return `<article class="col">
    <h3>${esc(plan.name)}</h3>
    <p class="where">${esc(where(plan))}</p>
    <div class="maps">
      <figure><canvas data-map="${idx}:winter" width="520" height="520"></canvas><figcaption>Winter solstice, hours of direct sun</figcaption></figure>
      <figure><canvas data-map="${idx}:summer" width="520" height="520"></canvas><figcaption>Summer solstice, hours of direct sun</figcaption></figure>
    </div>
    <table class="stats">
      <tr><th>Floor area</th><td>${fmtArea(a.area, units)}</td></tr>
      <tr><th>Winter sun, average over the floor</th><td>${a.winter.mean.toFixed(1)} h</td></tr>
      <tr><th>Floor with ${ADEQUATE_HOURS}+ hours in winter</th><td>${Math.round(a.winter.share * 100)}%</td></tr>
      <tr><th>Deepest winter sun reaches</th><td>${fmtLen(a.reach, units)}</td></tr>
      <tr><th>Summer sun, average over the floor</th><td>${a.summer.mean.toFixed(1)} h</td></tr>
      <tr><th>Floor with ${ADEQUATE_HOURS}+ hours in summer</th><td>${Math.round(a.summer.share * 100)}%</td></tr>
    </table>
    <ul class="flags">${flags}</ul>
  </article>`;
}

function verdict(pa, a, pb, b) {
  if (!pb) {
    if (a.winter.mean === 0) return `${pa.name} gets no direct sun on the shortest day of the year.`;
    return `${pa.name} averages ${a.winter.mean.toFixed(1)} hours of direct sun across the floor on the shortest day, and ${a.summer.mean.toFixed(1)} on the longest.`;
  }
  const [hi, lo, hiA, loA] = a.winter.mean >= b.winter.mean ? [pa, pb, a, b] : [pb, pa, b, a];
  if (hiA.winter.mean === 0) return 'Neither plan gets direct sun on the shortest day of the year.';
  if (loA.winter.mean === 0) return `${hi.name} gets winter sun (${hiA.winter.mean.toFixed(1)} hours on average). ${lo.name} gets none.`;
  const ratio = hiA.winter.mean / loA.winter.mean;
  if (ratio < 1.15) return `The two plans get about the same winter sun: ${hiA.winter.mean.toFixed(1)} and ${loA.winter.mean.toFixed(1)} hours on average.`;
  return `${hi.name} gets ${ratio.toFixed(1)} times the winter sun of ${lo.name}: ${hiA.winter.mean.toFixed(1)} hours on average against ${loA.winter.mean.toFixed(1)}.`;
}

export function renderSheet(body, planA, planB, year, units) {
  const a = analyze(planA, year);
  const b = planB ? analyze(planB, year) : null;
  body.innerHTML = `<p class="verdict">${esc(verdict(planA, a, planB, b))}</p>
    <div class="cols">${column(planA, a, units, 0)}${planB ? column(planB, b, units, 1) : ''}</div>
    <p class="sheetFoot">Direct sun only: no bounced or diffuse light, clear skies assumed, and only the neighbours drawn on the plan cast shade. Solar position follows the NOAA Solar Calculator equations.</p>`;
  for (const canvas of body.querySelectorAll('canvas[data-map]')) {
    const [idx, season] = canvas.dataset.map.split(':');
    const plan = idx === '0' ? planA : planB, res = idx === '0' ? a : b;
    drawPlan(canvas.getContext('2d'), canvas.width, canvas.height, fitCamera(plan, canvas.width, canvas.height, 0.08), plan, { grid: res[season].grid, mini: true, units });
  }
}
