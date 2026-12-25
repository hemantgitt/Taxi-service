import { Clock, MapPin } from "lucide-react";

import type { Place } from "@/types/ride";

type PlaceRowProps = { place: Place; recent?: boolean; onSelect: (place: Place) => void };

export function PlaceRow({ place, recent, onSelect }: PlaceRowProps) {
  const Icon = recent ? Clock : MapPin;

  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(place)}
        className="flex min-h-14 w-full items-center gap-3 rounded-xl py-2 text-left hover:bg-surface focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="min-w-0">
          <span className="block truncate font-medium">{place.name}</span>
          <span className="block truncate text-sm text-muted-foreground">{place.address}</span>
        </span>
      </button>
    </li>
  );
}
