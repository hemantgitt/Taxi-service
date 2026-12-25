import type { Place } from "@/types/ride";

import { PlaceListSkeleton } from "./place-list-skeleton";
import { PlaceRow } from "./place-row";

type RecentPlacesProps = {
  places: Place[] | undefined;
  isLoading: boolean;
  onSelect: (place: Place) => void;
};

export function RecentPlaces({ places, isLoading, onSelect }: RecentPlacesProps) {
  if (isLoading) return <PlaceListSkeleton />;
  if (!places?.length) {
    return <p className="py-4 text-sm text-muted-foreground">Your recent places will show up here.</p>;
  }

  return (
    <ul aria-label="Recent places">
      {places.map((place) => (
        <PlaceRow key={place.id} place={place} recent onSelect={onSelect} />
      ))}
    </ul>
  );
}
