import { useMemo, useState } from 'react';
import SantaMap from './components/SantaMap.jsx';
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
  const [follow, setFollow] = useState(false);

  return (
    <main>
      <h1>Tracker Świętego Mikołaja {year}</h1>
      <TimeControls clock={clock} flight={flight} />
      <label>
        <input type="checkbox" checked={follow} onChange={(e) => setFollow(e.target.checked)} /> Śledź sanie
      </label>
      <SantaMap route={route} state={state} time={clock.time} follow={follow} onUserMove={() => setFollow(false)} />
      <p>Następny przystanek: {state.next?.name ?? 'dom'}</p>
    </main>
  );
}
