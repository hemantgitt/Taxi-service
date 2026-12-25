import { AttributionControl, Map, setWorkerUrl } from "maplibre-gl";
import { useEffect, useRef, useState } from "react";

import { MUMBAI_CENTER, OSM_STYLE } from "./config";

/** Creates the map in the returned container. `map` is set once it has loaded. */
export function useMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<Map | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let instance: Map;
    try {
      setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
      instance = new Map({
        container: containerRef.current!,
        style: OSM_STYLE,
        center: MUMBAI_CENTER,
        zoom: 11.5,
        attributionControl: false,
      });
    } catch {
      // No WebGL. Deferred so state is not set synchronously inside the effect.
      queueMicrotask(() => setFailed(true));
      return;
    }
    // Top right, because the bottom sheet covers the bottom edge.
    instance.addControl(new AttributionControl({ compact: false }), "top-right");
    instance.once("load", () => setMap(instance));

    return () => {
      setMap(null);
      instance.remove();
    };
  }, []);

  return { containerRef, map, failed };
}
