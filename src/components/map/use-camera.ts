import { LngLatBounds, type Map } from "maplibre-gl";
import { useEffect } from "react";

import type { LngLat } from "@/types/ride";

/** Keeps `points` visible in the part of the map not covered by the sheet. */
export function useCamera(map: Map | null, points: LngLat[], bottomInset: number) {
  useEffect(() => {
    if (!map || points.length === 0) return;
    // Padding larger than the canvas would make MapLibre give up.
    const inset = Math.min(bottomInset, map.getContainer().clientHeight * 0.6);

    if (points.length === 1) {
      map.easeTo({ center: points[0], zoom: 14, offset: [0, -inset / 2] });
      return;
    }
    const bounds = points.reduce((b, p) => b.extend(p), new LngLatBounds(points[0], points[0]));
    map.fitBounds(bounds, { padding: { top: 90, bottom: inset + 32, left: 48, right: 48 }, maxZoom: 15 });
  }, [map, points, bottomInset]);
}
