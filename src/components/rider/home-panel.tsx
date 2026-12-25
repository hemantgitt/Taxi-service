"use client";

import { Search } from "lucide-react";

import { useAppDispatch } from "@/store/hooks";
import { useGetSavedPlacesQuery } from "@/store/ride-api";
import { destinationPicked, searchOpened } from "@/store/ride-flow";
import type { Place } from "@/types/ride";

import { QuickChips } from "./quick-chips";
import { RecentPlaces } from "./recent-places";

export function HomePanel() {
  const dispatch = useAppDispatch();
  const { data, isLoading } = useGetSavedPlacesQuery();
  const select = (place: Place) => dispatch(destinationPicked(place));

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => dispatch(searchOpened())}
        className="flex h-14 w-full items-center gap-3 rounded-(--radius-card) bg-surface px-4 text-lg font-semibold focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Search className="size-5" aria-hidden />
        Where to?
      </button>
      <QuickChips saved={data} onSelect={select} />
      <RecentPlaces places={data?.recent} isLoading={isLoading} onSelect={select} />
    </div>
  );
}
