import { formatCountdown, formatDateTime } from '../lib/format.js';

const PHASES = {
  before: 'Sanie czekają na biegunie północnym',
  flying: 'Mikołaj w drodze!',
  after: 'Wszystkie prezenty dostarczone',
};

export default function ProgressBar({ state, time, flight, stops }) {
  const percent = state.progress * 100;

  return (
    <section className="card progress">
      <div className="progress-head">
        <strong>{PHASES[state.phase]}</strong>
        <span>{percent.toFixed(1)}%</span>
      </div>
      <div
        className="track"
        role="progressbar"
        aria-label="Postęp lotu Mikołaja"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
      >
        <div className="fill" style={{ width: `${percent}%` }} />
        <span className="marker" style={{ left: `${percent}%` }}>🛷</span>
      </div>
      <p className="muted">
        Odwiedzone przystanki: {state.visited} / {stops}
        {state.phase === 'before' && ` · start za ${formatCountdown(flight.start - time)} (${formatDateTime(flight.start)})`}
        {state.phase === 'flying' && ` · następny: ${state.next.name} o ${formatDateTime(state.next.time)}`}
      </p>
    </section>
  );
}
