"use client";

import "maplibre-gl/dist/maplibre-gl.css";

import { Skeleton } from "@/components/ui/skeleton";
import type { LngLat } from "@/types/ride";

import { useCamera } from "./use-camera";
import { useMap } from "./use-map";
import { useMarker } from "./use-markers";
import { useRouteLine } from "./use-route-line";

export type RideMapProps = {
  /** Points to keep in view. Memoise: a new array moves the camera. */
  focus: LngLat[];
  route?: LngLat[];
  pickup?: LngLat;
  dropoff?: LngLat;
  car?: LngLat;
  /** Height in pixels of whatever covers the bottom of the map. */
  bottomInset: number;
};

export default function RideMap({ focus, route, pickup, dropoff, car, bottomInset }: RideMapProps) {
  const { containerRef, map, failed } = useMap();
  useRouteLine(map, route);
  useMarker(map, "pickup", pickup);
  useMarker(map, "dropoff", dropoff);
  useMarker(map, "car", car);
  useCamera(map, focus, bottomInset);

  return (
    <div className="absolute inset-0 bg-surface">
      {/* MapLibre forces position: relative, so size it rather than inset it. */}
      <div ref={containerRef} className="size-full" />
      {!map && !failed && <Skeleton className="absolute inset-0 rounded-none" aria-label="Loading map" />}
      {failed && (
        <p role="status" className="absolute inset-x-6 top-1/4 text-center text-muted-foreground">
          The map could not be loaded in this browser.
        </p>
      )}
    </div>
  );
}
