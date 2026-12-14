import { POLISH_CITIES, ROUTE_CITIES } from '../data/cities.js';

const API = 'https://geocoding-api.open-meteo.com/v1/search';
const LOCAL = [...POLISH_CITIES, ...ROUTE_CITIES];
const plain = (text) => text.toLowerCase().replaceAll('ł', 'l').normalize('NFD').replace(/\p{Diacritic}/gu, '');

export const searchLocal = (query) => LOCAL.filter((c) => plain(c.name).startsWith(plain(query))).slice(0, 6);

/** Dowolna miejscowość z Open-Meteo; bez sieci korzysta z wbudowanej listy. */
export async function searchTowns(query, signal) {
  const params = new URLSearchParams({ name: query, count: '6', language: 'pl' });
  try {
    const response = await fetch(`${API}?${params}`, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { results = [] } = await response.json();
    return results.map((r) => ({
      name: r.name,
      region: r.admin1,
      country: r.country ?? '',
      lat: r.latitude,
      lon: r.longitude,
      timezone: r.timezone,
    }));
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    return searchLocal(query);
  }
}
