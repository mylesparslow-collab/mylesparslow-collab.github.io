// Solar position from the NOAA Solar Calculator equations (Meeus-based).
// Written from the published equations; tools/noaa/main.js is reference only.

const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

// Atmospheric refraction correction in degrees, for an exo-atmospheric elevation in degrees.
function refraction(elev) {
  if (elev > 85) return 0;
  const te = Math.tan(rad(elev));
  let arcsec;
  if (elev > 5) arcsec = 58.1 / te - 0.07 / te ** 3 + 0.000086 / te ** 5;
  else if (elev > -0.575) arcsec = 1735 + elev * (-518.2 + elev * (103.4 + elev * (-12.79 + elev * 0.711)));
  else arcsec = -20.774 / te;
  return arcsec / 3600;
}

/**
 * @param {Date} dateUTC
 * @param {number} lat degrees north
 * @param {number} lon degrees east
 * @returns {{azimuthDeg: number, elevationDeg: number}} azimuth clockwise from true north
 */
export function solarPosition(dateUTC, lat, lon) {
  const jd = dateUTC.getTime() / 86400000 + 2440587.5;
  const t = (jd - 2451545) / 36525; // Julian century

  let l0 = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360; // geometric mean longitude
  if (l0 < 0) l0 += 360;
  const m = 357.52911 + t * (35999.05029 - 0.0001537 * t); // geometric mean anomaly
  const mr = rad(m);
  const ecc = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const centre =
    Math.sin(mr) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
    Math.sin(2 * mr) * (0.019993 - 0.000101 * t) +
    Math.sin(3 * mr) * 0.000289;
  const trueLong = l0 + centre;
  const omega = 125.04 - 1934.136 * t;
  const apparentLong = trueLong - 0.00569 - 0.00478 * Math.sin(rad(omega));
  const seconds = 21.448 - t * (46.815 + t * (0.00059 - t * 0.001813));
  const meanObliq = 23 + (26 + seconds / 60) / 60;
  const obliq = meanObliq + 0.00256 * Math.cos(rad(omega));
  const decl = deg(Math.asin(Math.sin(rad(obliq)) * Math.sin(rad(apparentLong))));

  // Equation of time, minutes
  const y = Math.tan(rad(obliq) / 2) ** 2;
  const l0r = rad(l0);
  const eqTime =
    4 *
    deg(
      y * Math.sin(2 * l0r) -
        2 * ecc * Math.sin(mr) +
        4 * ecc * y * Math.sin(mr) * Math.cos(2 * l0r) -
        0.5 * y * y * Math.sin(4 * l0r) -
        1.25 * ecc * ecc * Math.sin(2 * mr),
    );

  const minutesUTC = (((jd + 0.5) % 1) + 1) % 1 * 1440;
  const trueSolarTime = (((minutesUTC + eqTime + 4 * lon) % 1440) + 1440) % 1440;
  let hourAngle = trueSolarTime / 4 - 180;
  if (hourAngle < -180) hourAngle += 360;

  const latR = rad(lat);
  const decR = rad(decl);
  const cosZ = Math.min(1, Math.max(-1, Math.sin(latR) * Math.sin(decR) + Math.cos(latR) * Math.cos(decR) * Math.cos(rad(hourAngle))));
  const zenith = deg(Math.acos(cosZ));
  const azDenom = Math.cos(latR) * Math.sin(rad(zenith));
  let azimuth;
  if (Math.abs(azDenom) > 0.001) {
    const c = Math.min(1, Math.max(-1, (Math.sin(latR) * Math.cos(rad(zenith)) - Math.sin(decR)) / azDenom));
    azimuth = 180 - deg(Math.acos(c));
    if (hourAngle > 0) azimuth = -azimuth;
  } else {
    azimuth = lat > 0 ? 180 : 0;
  }
  if (azimuth < 0) azimuth += 360;

  const exoatmElevation = 90 - zenith;
  const elevationDeg = exoatmElevation + refraction(exoatmElevation);
  return { azimuthDeg: azimuth, elevationDeg };
}
