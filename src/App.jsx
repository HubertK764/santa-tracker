import { useMemo } from 'react';
import TimeControls from './components/TimeControls.jsx';
import { ROUTE_CITIES } from './data/cities.js';
import { useSantaClock } from './hooks/useSantaClock.js';
import { buildRoute, flightState, flightWindow, flightYear } from './lib/schedule.js';

export default function App() {
  const clock = useSantaClock();
  const year = flightYear(clock.now);
  const flight = useMemo(() => flightWindow(year), [year]);
  const route = useMemo(() => buildRoute(ROUTE_CITIES, year), [year]);
  const state = flightState(route, clock.time);

  return (
    <main>
      <h1>Tracker Świętego Mikołaja {year}</h1>
      <TimeControls clock={clock} flight={flight} />
      <p>Następny przystanek: {state.next?.name ?? 'dom'}</p>
    </main>
  );
}
