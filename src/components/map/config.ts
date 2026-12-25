import type { StyleSpecification } from "maplibre-gl";

import type { LngLat } from "@/types/ride";

export const MUMBAI_CENTER: LngLat = [72.8777, 19.076];

// OpenStreetMap's public tiles are for light use only. Move to a tile provider
// before launch: https://operations.osmfoundation.org/policies/tiles/
export const OSM_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: "raster",
      tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
      tileSize: 256,
      maxzoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    },
  },
  layers: [{ id: "osm", type: "raster", source: "osm" }],
};
