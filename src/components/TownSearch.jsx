import { useEffect, useState } from 'react';
import { searchTowns } from '../lib/geocode.js';

export default function TownSearch({ onSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);

  useEffect(() => {
    setResults(null);
    if (query.trim().length < 2) return undefined;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      searchTowns(query.trim(), controller.signal).then(setResults).catch(() => {});
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const choose = (town) => {
    onSelect(town);
    setQuery('');
  };

  return (
    <div className="search">
      <label htmlFor="town">Znajdź swoją miejscowość</label>
      <input
        id="town"
        value={query}
        autoComplete="off"
        placeholder="np. Kraków"
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && results?.[0] && choose(results[0])}
      />
      {results && (
        <ul>
          {results.length === 0 && <li className="empty">Brak wyników</li>}
          {results.map((r) => (
            <li key={`${r.lat},${r.lon}`}>
              <button type="button" onClick={() => choose(r)}>
                {r.name} <small>{[r.region, r.country].filter(Boolean).join(', ')}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
