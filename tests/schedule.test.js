import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { POLISH_CITIES, ROUTE_CITIES } from '../src/data/cities.js';
import { distanceKm, toSegments } from '../src/lib/geo.js';
import { arrivalTime, buildRoute, flightState, flightWindow, flightYear } from '../src/lib/schedule.js';

const warsaw = POLISH_CITIES[0];
const route = buildRoute(ROUTE_CITIES, 2026, warsaw);
const { start, end } = flightWindow(2026);

describe('harmonogram', () => {
  it('wybiera bieżący rok, a po zakończeniu lotu następny', () => {
    assert.equal(flightYear(Date.UTC(2026, 11, 14)), 2026);
    assert.equal(flightYear(Date.UTC(2026, 11, 26)), 2027);
  });

  it('przylatuje do Warszawy około północy czasu lokalnego', () => {
    const t = new Date(arrivalTime(warsaw, 2026));
    assert.equal(t.getUTCDate(), 24);
    assert.equal(t.getUTCHours(), 22); // 23:xx w Polsce
  });

  it('jest posortowany i mieści się w oknie lotu', () => {
    route.slice(1).forEach((s, i) => assert.ok(s.time >= route[i].time));
    assert.equal(route[0].time, start);
    assert.equal(route.at(-1).time, end);
  });

  it('o godzinie przylotu sanie są nad wybraną miejscowością', () => {
    const state = flightState(route, arrivalTime(warsaw, 2026));
    assert.ok(distanceKm(state.position, warsaw) < 1);
  });

  it('liczy postęp od 0 do 1', () => {
    assert.equal(flightState(route, start - 1000).progress, 0);
    assert.ok(Math.abs(flightState(route, (start + end) / 2).progress - 0.5) < 1e-6);
    assert.equal(flightState(route, end + 1000).progress, 1);
    assert.equal(flightState(route, end + 1000).phase, 'after');
  });

  it('nie rysuje linii przez całą mapę na linii zmiany daty', () => {
    for (const segment of toSegments(route)) {
      segment.slice(1).forEach(([, lon], i) => assert.ok(Math.abs(lon - segment[i][1]) <= 180));
    }
  });
});
