"use client";

import { ArrowLeft } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetSavedPlacesQuery } from "@/store/ride-api";
import { fieldFocused, placeSelected, searchClosed, type SearchField as Field } from "@/store/ride-flow";
import type { Place } from "@/types/ride";

import { RecentPlaces } from "./recent-places";
import { SearchField } from "./search-field";
import { SearchResults } from "./search-results";
import { usePlaceSearch } from "./use-place-search";

const FIELDS = [
  { field: "pickup", label: "Pickup", empty: "Pickup location" },
  { field: "dropoff", label: "Drop-off", empty: "Where to?" },
] as const;

export function SearchPanel() {
  const dispatch = useAppDispatch();
  const flow = useAppSelector((state) => state.rideFlow);
  const [query, setQuery] = useState("");
  const saved = useGetSavedPlacesQuery();
  const search = usePlaceSearch(query);

  const other = flow.activeField === "pickup" ? flow.dropoff : flow.pickup;
  const notOther = (places: Place[] | undefined) => places?.filter((p) => p.id !== other?.id);

  const focus = (field: Field) => {
    if (field !== flow.activeField) setQuery("");
    dispatch(fieldFocused(field));
  };
  const select = (place: Place) => {
    setQuery("");
    dispatch(placeSelected(place));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1">
        <Button variant="ghost" className="-ml-2 size-11 rounded-full" aria-label="Back to home" onClick={() => dispatch(searchClosed())}>
          <ArrowLeft className="size-5" />
        </Button>
        <h2 className="text-xl font-semibold tracking-tight">Plan your ride</h2>
      </div>
      {FIELDS.map(({ field, label, empty }) => {
        const active = field === flow.activeField;
        const place = flow[field];
        return (
          <SearchField
            key={field}
            label={label}
            marker={field}
            autoFocus={field === "dropoff"}
            value={active ? query : (place?.name ?? "")}
            placeholder={active && place ? place.name : empty}
            onFocus={() => focus(field)}
            onChange={(event) => setQuery(event.target.value)}
          />
        );
      })}
      {query.trim() ? (
        <SearchResults query={query.trim()} {...search} results={notOther(search.results)} onSelect={select} />
      ) : (
        <RecentPlaces places={notOther(saved.data?.recent)} isLoading={saved.isLoading} onSelect={select} />
      )}
    </div>
  );
}
