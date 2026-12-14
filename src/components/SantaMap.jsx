import { useEffect, useMemo } from 'react';
import L from 'leaflet';
import { CircleMarker, GeoJSON, MapContainer, Marker, Pane, Polyline, TileLayer, Tooltip, useMap, useMapEvents } from 'react-leaflet';
import { feature } from 'topojson-client';
import land from 'world-atlas/land-110m.json';
import { toSegments } from '../lib/geo.js';
import 'leaflet/dist/leaflet.css';

const LAND = feature(land, land.objects.land);
const sleighIcon = L.divIcon({ className: 'sleigh', html: '🎅🛷', iconSize: [56, 32], iconAnchor: [28, 16] });
// Biegun leży poza odwzorowaniem mapy, więc przycinamy szerokość geograficzną.
const onMap = (lat, lon) => [Math.max(-84, Math.min(84, lat)), lon];
const clampLine = (segments) => segments.map((s) => s.map(([lat, lon]) => onMap(lat, lon)));

function Camera({ position, follow, town, onUserMove }) {
  const map = useMap();
  useMapEvents({ dragstart: onUserMove });

  useEffect(() => {
    if (town) map.setView([town.lat, town.lon], 5);
  }, [map, town]);

  useEffect(() => {
    if (follow) map.panTo(onMap(position.lat, position.lon), { animate: false });
  }, [map, follow, position.lat, position.lon]);

  return null;
}

export default function SantaMap({ route, state, time, town, follow, onUserMove }) {
  const { position } = state;
  const flown = useMemo(
    () => clampLine(toSegments([...route.filter((s) => s.time < time), position])),
    [route, time, position],
  );
  const remaining = useMemo(
    () => clampLine(toSegments([position, ...route.filter((s) => s.time > time)])),
    [route, time, position],
  );

  return (
    <MapContainer className="map" center={[30, 15]} zoom={2} minZoom={1} worldCopyJump>
      <Pane name="land" style={{ zIndex: 150 }}>
        <GeoJSON data={LAND} interactive={false} style={{ color: '#3d6b5c', weight: 1, fillColor: '#1f4238', fillOpacity: 1 }} />
      </Pane>
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <Polyline positions={remaining} pathOptions={{ color: '#9fb4d8', weight: 1.5, dashArray: '4 6' }} />
      <Polyline positions={flown} pathOptions={{ color: '#ffcf5c', weight: 3 }} />
      {route.slice(1, -1).map((stop) => (
        <CircleMarker
          key={`${stop.name}-${stop.lat}`}
          center={[stop.lat, stop.lon]}
          radius={stop.name === town?.name ? 7 : 3}
          pathOptions={{
            color: stop.name === town?.name ? '#ff5d5d' : stop.time <= time ? '#ffcf5c' : '#9fb4d8',
            fillOpacity: 1,
          }}
        >
          <Tooltip>{stop.name}</Tooltip>
        </CircleMarker>
      ))}
      <Marker position={onMap(position.lat, position.lon)} icon={sleighIcon} zIndexOffset={1000} />
      <Camera position={position} follow={follow} town={town} onUserMove={onUserMove} />
    </MapContainer>
  );
}
