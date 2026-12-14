import { useMemo, useState } from 'react';
import ArrivalCard from './components/ArrivalCard.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import SantaMap from './components/SantaMap.jsx';
import TownSearch from './components/TownSearch.jsx';
import TimeControls from './components/TimeControls.jsx';
import { POLISH_CITIES, ROUTE_CITIES } from './data/cities.js';
import { useSantaClock } from './hooks/useSantaClock.js';
import { buildRoute, flightState, flightWindow, flightYear } from './lib/schedule.js';

export default function App() {
  const clock = useSantaClock();
  const year = flightYear(clock.now);
  const flight = useMemo(() => flightWindow(year), [year]);
  const [town, setTown] = useState(POLISH_CITIES[0]);
  const route = useMemo(() => buildRoute(ROUTE_CITIES, year, town), [year, town]);
  const state = flightState(route, clock.time);
  const [follow, setFollow] = useState(false);
  const selectTown = (next) => {
    setFollow(false);
    setTown(next);
  };

  return (
    <main>
      <header>
        <h1>🎄 Tracker Świętego Mikołaja {year}</h1>
        <TimeControls
          clock={{ ...clock, startDemo: (window) => { setFollow(true); clock.startDemo(window); } }}
          flight={flight}
        />
      </header>
      <ProgressBar state={state} time={clock.time} flight={flight} stops={route.length - 2} />
      <div className="layout">
        <div className="map-wrap">
          <SantaMap route={route} state={state} time={clock.time} town={town} follow={follow} onUserMove={() => setFollow(false)} />
          <label className="follow">
            <input type="checkbox" checked={follow} onChange={(e) => setFollow(e.target.checked)} /> Śledź sanie
          </label>
        </div>
        <aside>
          <TownSearch onSelect={selectTown} />
          <ArrivalCard town={town} year={year} time={clock.time} position={state.position} />
        </aside>
      </div>
    </main>
  );
}
