import type { LngLat, RideOption } from "@/types/ride";

import { delay } from "./delay";
import { mockDistanceKm } from "./route";

const RATES = [
  { id: "bike", name: "Bike", seats: 1, etaMinutes: 2, basePaise: 2000, perKmPaise: 800 },
  { id: "auto", name: "Auto", seats: 3, etaMinutes: 3, basePaise: 3000, perKmPaise: 1500 },
  { id: "cab", name: "Cab", seats: 4, etaMinutes: 5, basePaise: 6000, perKmPaise: 2200 },
] as const;

/** Display-only estimates. Real fares must be computed on the server. */
export async function fetchRideOptions(from: LngLat, to: LngLat, signal?: AbortSignal): Promise<RideOption[]> {
  await delay(700, signal);
  const km = mockDistanceKm(from, to);

  return RATES.map(({ basePaise, perKmPaise, ...ride }) => ({
    ...ride,
    farePaise: Math.round((basePaise + perKmPaise * km) / 100) * 100,
  }));
}
