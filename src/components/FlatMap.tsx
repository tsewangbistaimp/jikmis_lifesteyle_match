"use client";

// OpenStreetMap through Leaflet (project document, section 9: no map bill in version 1).
// Loaded only in the browser through MapView below, because Leaflet needs `window`.

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, Tooltip } from "react-leaflet";

export interface MapPoint {
  lat: number;
  lng: number;
  label: string;
  kind?: "flat" | "place";
}

const pin = (label: string, kind: MapPoint["kind"]) =>
  L.divIcon({
    className: "",
    html: `<div class="map-pin${kind === "place" ? " map-pin--place" : ""}">${label}</div>`,
    iconSize: undefined,
    iconAnchor: [20, 12],
  });

export default function FlatMap({ points, zoom = 16 }: { points: MapPoint[]; zoom?: number }) {
  const center = points[0];
  return (
    <MapContainer center={[center.lat, center.lng]} zoom={zoom} scrollWheelZoom={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {points.map((p) => (
        <Marker key={p.label} position={[p.lat, p.lng]} icon={pin(p.label, p.kind)}>
          <Tooltip>{p.label}</Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
