import { fetchRideOptions } from "@/lib/mock/rides";
import { fetchSavedPlaces, searchPlaces } from "@/lib/mock/search";
import type { LngLat, Place, RideOption, SavedPlaces } from "@/types/ride";

import { api } from "./api";

async function fromMock<T>(request: Promise<T>) {
  try {
    return { data: await request };
  } catch (error) {
    return { error: { status: "CUSTOM_ERROR" as const, error: String(error) } };
  }
}

// Mock-backed. Swap each `queryFn` for `query` when the API routes exist.
export const rideApi = api.injectEndpoints({
  endpoints: (build) => ({
    getSavedPlaces: build.query<SavedPlaces, void>({
      queryFn: (_, { signal }) => fromMock(fetchSavedPlaces(signal)),
    }),
    searchPlaces: build.query<Place[], string>({
      queryFn: (query, { signal }) => fromMock(searchPlaces(query, signal)),
    }),
    getRideOptions: build.query<RideOption[], { from: LngLat; to: LngLat }>({
      queryFn: ({ from, to }, { signal }) => fromMock(fetchRideOptions(from, to, signal)),
    }),
  }),
});

export const { useGetSavedPlacesQuery, useLazySearchPlacesQuery, useGetRideOptionsQuery } = rideApi;
