import { distanceKm } from '../lib/geo.js';
import { formatCountdown, formatDateTime } from '../lib/format.js';
import { arrivalTime } from '../lib/schedule.js';

export default function ArrivalCard({ town, year, time, position }) {
  const arrival = arrivalTime(town, year);
  const left = arrival - time;
  const userZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const otherZone = town.timezone && town.timezone !== userZone;

  return (
    <section className="card arrival">
      <h2>{town.name}</h2>
      <p className="muted">Planowany przylot Mikołaja</p>
      <p className="big">{formatDateTime(arrival)}</p>
      <p className="muted">Twój czas ({userZone})</p>
      {otherZone && <p>Czas na miejscu: {formatDateTime(arrival, town.timezone)}</p>}
      <p className="countdown" role="timer">
        {left > 0 ? `Za ${formatCountdown(left)}` : 'Mikołaj już tu był! 🎁'}
      </p>
      <p>Odległość sań: {Math.round(distanceKm(position, town)).toLocaleString('pl-PL')} km</p>
    </section>
  );
}
