const RAD = Math.PI / 180;
const EARTH_RADIUS_KM = 6371;

const toVector = ({ lat, lon }) => [
  Math.cos(lat * RAD) * Math.cos(lon * RAD),
  Math.cos(lat * RAD) * Math.sin(lon * RAD),
  Math.sin(lat * RAD),
];

function angleBetween(a, b) {
  const va = toVector(a);
  const vb = toVector(b);
  const dot = va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2];
  return Math.acos(Math.min(1, Math.max(-1, dot)));
}

export const distanceKm = (a, b) => angleBetween(a, b) * EARTH_RADIUS_KM;

/** Punkt na ortodromie między a i b; f z przedziału 0..1. */
export function interpolate(a, b, f) {
  const d = angleBetween(a, b);
  if (d < 1e-9) return { lat: a.lat, lon: a.lon };
  const va = toVector(a);
  const vb = toVector(b);
  const ka = Math.sin((1 - f) * d) / Math.sin(d);
  const kb = Math.sin(f * d) / Math.sin(d);
  const [x, y, z] = va.map((v, i) => ka * v + kb * vb[i]);
  return { lat: Math.atan2(z, Math.hypot(x, y)) / RAD, lon: Math.atan2(y, x) / RAD };
}

/** Zamienia listę punktów w segmenty [lat, lon], przecięte na linii zmiany daty. */
export function toSegments(points, steps = 24) {
  const segments = [[]];
  let previous = null;
  for (let i = 0; i < points.length - 1; i += 1) {
    for (let s = 0; s <= steps; s += 1) {
      const p = interpolate(points[i], points[i + 1], s / steps);
      if (previous && Math.abs(p.lon - previous.lon) > 180) segments.push([]);
      segments[segments.length - 1].push([p.lat, p.lon]);
      previous = p;
    }
  }
  return segments.filter((segment) => segment.length > 1);
}
