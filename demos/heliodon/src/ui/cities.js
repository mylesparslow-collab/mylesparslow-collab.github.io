export const cities = [
  { name: 'New York', lat: 40.71, lon: -74.01, timeZone: 'America/New_York' },
  { name: 'Los Angeles', lat: 34.05, lon: -118.24, timeZone: 'America/Los_Angeles' },
  { name: 'San Francisco', lat: 37.77, lon: -122.42, timeZone: 'America/Los_Angeles' },
  { name: 'Seattle', lat: 47.61, lon: -122.33, timeZone: 'America/Los_Angeles' },
  { name: 'Chicago', lat: 41.88, lon: -87.63, timeZone: 'America/Chicago' },
  { name: 'Austin', lat: 30.27, lon: -97.74, timeZone: 'America/Chicago' },
  { name: 'Denver', lat: 39.74, lon: -104.99, timeZone: 'America/Denver' },
  { name: 'Miami', lat: 25.76, lon: -80.19, timeZone: 'America/New_York' },
  { name: 'Boston', lat: 42.36, lon: -71.06, timeZone: 'America/New_York' },
  { name: 'Toronto', lat: 43.65, lon: -79.38, timeZone: 'America/Toronto' },
  { name: 'Vancouver', lat: 49.28, lon: -123.12, timeZone: 'America/Vancouver' },
  { name: 'Mexico City', lat: 19.43, lon: -99.13, timeZone: 'America/Mexico_City' },
  { name: 'London', lat: 51.51, lon: -0.13, timeZone: 'Europe/London' },
  { name: 'Paris', lat: 48.86, lon: 2.35, timeZone: 'Europe/Paris' },
  { name: 'Berlin', lat: 52.52, lon: 13.4, timeZone: 'Europe/Berlin' },
  { name: 'Barcelona', lat: 41.39, lon: 2.17, timeZone: 'Europe/Madrid' },
  { name: 'Stockholm', lat: 59.33, lon: 18.07, timeZone: 'Europe/Stockholm' },
  { name: 'Dubai', lat: 25.2, lon: 55.27, timeZone: 'Asia/Dubai' },
  { name: 'Singapore', lat: 1.35, lon: 103.82, timeZone: 'Asia/Singapore' },
  { name: 'Tokyo', lat: 35.68, lon: 139.69, timeZone: 'Asia/Tokyo' },
  { name: 'Sydney', lat: -33.87, lon: 151.21, timeZone: 'Australia/Sydney' },
  { name: 'Melbourne', lat: -37.81, lon: 144.96, timeZone: 'Australia/Melbourne' },
  { name: 'Cape Town', lat: -33.92, lon: 18.42, timeZone: 'Africa/Johannesburg' },
  { name: 'Buenos Aires', lat: -34.6, lon: -58.38, timeZone: 'America/Argentina/Buenos_Aires' },
  { name: 'São Paulo', lat: -23.55, lon: -46.63, timeZone: 'America/Sao_Paulo' },
];

export function nearestCity(lat, lon) {
  let best = null, bestD = Infinity;
  for (const c of cities) {
    const d = (c.lat - lat) ** 2 + ((c.lon - lon) * Math.cos((lat * Math.PI) / 180)) ** 2;
    if (d < bestD) { bestD = d; best = c; }
  }
  return { city: best, exact: bestD < 0.01 };
}
