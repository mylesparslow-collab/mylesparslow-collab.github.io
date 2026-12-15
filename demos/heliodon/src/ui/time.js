// Local wall-clock time at a site ↔ UTC, using the browser's time-zone database.

const formatters = new Map();
function formatter(tz) {
  if (!formatters.has(tz)) {
    formatters.set(tz, new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23',
      year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric',
    }));
  }
  return formatters.get(tz);
}

// Minutes the zone is ahead of UTC at the given instant.
export function tzOffsetMinutes(tz, utcMs) {
  const p = {};
  for (const { type, value } of formatter(tz).formatToParts(new Date(utcMs))) p[type] = Number(value);
  const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return Math.round((asUTC - utcMs) / 60000);
}

// dateStr "YYYY-MM-DD", minutes after local midnight → UTC milliseconds.
export function localToUTC(dateStr, minutes, tz) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const guess = Date.UTC(y, m - 1, d, 0, minutes);
  const first = guess - tzOffsetMinutes(tz, guess) * 60000;
  return guess - tzOffsetMinutes(tz, first) * 60000;
}

export function fmtClock(minutes) {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  const ampm = h < 12 ? 'am' : 'pm';
  return `${((h + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')} ${ampm}`;
}

// Season dates for a hemisphere. Solstice and equinox days are fixed to the
// 21st/20th, which is within a day of the astronomical event in any year.
export function seasonDate(season, year, lat) {
  const north = lat >= 0;
  if (season === 'equinox') return `${year}-03-20`;
  const june = `${year}-06-21`, december = `${year}-12-21`;
  if (season === 'summer') return north ? june : december;
  return north ? december : june;
}

const WINDS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
export const norm360 = (deg) => ((deg % 360) + 360) % 360;
export const windName = (deg) => WINDS[Math.round(norm360(deg) / 22.5) % 16];

export function fmtLen(m, units) {
  if (units === 'metric') return `${m.toFixed(m < 10 ? 2 : 1)} m`;
  const inches = Math.round(m / 0.0254);
  const ft = Math.floor(inches / 12), i = inches % 12;
  return i ? `${ft}′ ${i}″` : `${ft}′`;
}

// Reads "12", "12.5", "12' 6", "12 ft 6 in" as feet and inches, or a plain number of metres.
export function parseLen(text, units) {
  const nums = String(text).match(/\d+(?:\.\d+)?/g);
  if (!nums) return NaN;
  if (units === 'metric') return Number(nums[0]);
  return (Number(nums[0]) + (nums[1] ? Number(nums[1]) / 12 : 0)) * 0.3048;
}

export function fmtArea(m2, units) {
  return units === 'metric' ? `${m2.toFixed(1)} m²` : `${Math.round(m2 * 10.7639)} sq ft`;
}
