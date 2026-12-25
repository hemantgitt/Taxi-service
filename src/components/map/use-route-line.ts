import type { GeoJSONSource, Map } from "maplibre-gl";
import { useEffect } from "react";

import type { LngLat } from "@/types/ride";

export function useRouteLine(map: Map | null, route: LngLat[] | undefined) {
  useEffect(() => {
    if (!map) return;
    const data: GeoJSON.Feature = {
      type: "Feature",
      properties: {},
      geometry: { type: "LineString", coordinates: route ?? [] },
    };
    const source = map.getSource<GeoJSONSource>("route");
    if (source) {
      source.setData(data);
      return;
    }
    map.addSource("route", { type: "geojson", data });
    map.addLayer({
      id: "route",
      type: "line",
      source: "route",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: { "line-color": "#111111", "line-width": 5 },
    });
  }, [map, route]);
}
