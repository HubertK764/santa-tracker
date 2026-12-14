# 🎅 Tracker Świętego Mikołaja

Aplikacja w React pokazująca lot Mikołaja w wigilijną noc.

## Funkcje
- mapa (Leaflet) z trasą i pozycją sań odświeżaną na żywo
- planowany czas przylotu do wybranej miejscowości, z odliczaniem
- pasek postępu całego lotu
- tryb symulacji (1 s = 10 minut lotu), żeby nie czekać do Wigilii

## Uruchomienie
Wymagany Node.js 20.19+ (testy: Node 22+).

```bash
npm install
npm run dev     # http://localhost:5173
npm test
npm run build   # wynik w dist/
```

## Jak liczona jest trasa
To zabawa, nie prawdziwe dane. Lot trwa od 24.12 10:00 UTC do 25.12 12:40 UTC.
Mikołaj przylatuje do miejscowości o północy czasu słonecznego (wg długości geograficznej),
a wybrana miejscowość staje się przystankiem na trasie.

## Zewnętrzne usługi
- kafelki mapy: [OpenStreetMap](https://www.openstreetmap.org/copyright)
- wyszukiwanie miejscowości: [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) (dane GeoNames; do użytku komercyjnego potrzebny klucz API)

Bez dostępu do tych usług działa uproszczona mapa lądów i wbudowana lista miast.
