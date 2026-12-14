"use client";

import dynamic from "next/dynamic";
import type { MapPoint } from "./FlatMap";

const FlatMap = dynamic(() => import("./FlatMap"), {
  ssr: false,
  loading: () => <div className="map-box" aria-hidden="true" />,
});

export function MapView({ points, zoom, height = 320 }: { points: MapPoint[]; zoom?: number; height?: number }) {
  return (
    <div className="map-box" style={{ height }}>
      <FlatMap points={points} zoom={zoom} />
    </div>
  );
}
