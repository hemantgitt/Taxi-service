import type { Map } from "maplibre-gl";
import { useEffect } from "react";

import type { LngLat } from "@/types/ride";

import { addMarker, type MarkerKind } from "./markers";

export function useMarker(map: Map | null, kind: MarkerKind, at: LngLat | undefined) {
  useEffect(() => {
    if (!map || !at) return;
    const marker = addMarker(map, kind, at);
    return () => {
      marker.remove();
    };
  }, [map, kind, at]);
}
