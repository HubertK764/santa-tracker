import { interpolate } from './geo.js';

export const NORTH_POLE = { name: 'Biegun północny', country: '', lat: 90, lon: 0 };

const HOUR = 3_600_000;
// Wyspy na wschód od linii zmiany daty, które świętują jako pierwsze.
const AHEAD_OF_DATELINE = new Set(['Pacific/Kiritimati', 'Pacific/Apia', 'Pacific/Tongatapu', 'Pacific/Fakaofo', 'Pacific/Kanton']);

/** Start 24.12 o 10:00 UTC, powrót 25.12 o 12:40 UTC. */
export const flightWindow = (year) => ({
  start: Date.UTC(year, 11, 24, 10, 0),
  end: Date.UTC(year, 11, 25, 12, 40),
});

/** Rok najbliższego (lub trwającego) lotu. */
export function flightYear(now) {
  const year = new Date(now).getUTCFullYear();
  return now > flightWindow(year).end ? year + 1 : year;
}

/** Mikołaj przylatuje o północy czasu słonecznego danego miejsca. */
export function arrivalTime(place, year) {
  const lon = AHEAD_OF_DATELINE.has(place.timezone) && place.lon < 0 ? place.lon + 360 : place.lon;
  return Date.UTC(year, 11, 25, 0, 0) - (lon / 15) * HOUR;
}

const samePlace = (a, b) => Math.abs(a.lat - b.lat) < 0.05 && Math.abs(a.lon - b.lon) < 0.05;

/** Trasa posortowana w czasie; wybrana miejscowość staje się jednym z przystanków. */
export function buildRoute(cities, year, town = null) {
  const stops = town ? [...cities.filter((c) => !samePlace(c, town)), town] : cities;
  const { start, end } = flightWindow(year);
  const timed = stops.map((s) => ({ ...s, time: arrivalTime(s, year) })).sort((a, b) => a.time - b.time);
  return [{ ...NORTH_POLE, time: start }, ...timed, { ...NORTH_POLE, time: end }];
}

/** Stan lotu w chwili `now`. */
export function flightState(route, now) {
  const first = route[0];
  const last = route[route.length - 1];
  const progress = Math.min(1, Math.max(0, (now - first.time) / (last.time - first.time)));

  if (now <= first.time) {
    return { phase: 'before', progress, position: first, previous: first, next: route[1], visited: 0 };
  }
  if (now >= last.time) {
    return { phase: 'after', progress, position: last, previous: last, next: null, visited: route.length - 2 };
  }

  const nextIndex = route.findIndex((s) => s.time > now);
  const previous = route[nextIndex - 1];
  const next = route[nextIndex];
  const f = (now - previous.time) / (next.time - previous.time);
  return { phase: 'flying', progress, position: interpolate(previous, next, f), previous, next, visited: nextIndex - 1 };
}
