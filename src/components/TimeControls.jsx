import { formatDateTime } from '../lib/format.js';

export default function TimeControls({ clock, flight }) {
  const { demo, playing, startDemo, seek, goLive, togglePlay } = clock;

  if (!demo) {
    return (
      <div className="controls">
        <span className="badge live">● NA ŻYWO</span>
        <button type="button" onClick={() => startDemo(flight)}>Zobacz symulację lotu</button>
      </div>
    );
  }

  return (
    <div className="controls">
      <span className="badge">SYMULACJA</span>
      <button type="button" onClick={togglePlay}>{playing ? 'Pauza' : 'Wznów'}</button>
      <input
        type="range"
        aria-label="Czas symulacji"
        min={demo.start}
        max={demo.end}
        step={60_000}
        value={demo.time}
        onChange={(e) => seek(Number(e.target.value))}
      />
      <span className="time">{formatDateTime(demo.time)}</span>
      <button type="button" onClick={goLive}>Wróć na żywo</button>
    </div>
  );
}
