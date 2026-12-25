import type { Place, SavedPlaces } from "@/types/ride";

import { delay } from "./delay";
import { CURRENT_LOCATION, HOME_PLACE, PLACES, RECENT_PLACES, WORK_PLACE } from "./places";

/** Stand-in for a geocoding request. Keeps the abortable signature of `fetch`. */
export async function searchPlaces(query: string, signal?: AbortSignal): Promise<Place[]> {
  await delay(400, signal);
  const needle = query.trim().toLowerCase();

  return [CURRENT_LOCATION, ...PLACES].filter((p) =>
    `${p.name} ${p.address}`.toLowerCase().includes(needle),
  );
}

export async function fetchSavedPlaces(signal?: AbortSignal): Promise<SavedPlaces> {
  await delay(500, signal);
  return { home: HOME_PLACE, work: WORK_PLACE, recent: RECENT_PLACES };
}
