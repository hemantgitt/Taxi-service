import { Briefcase, House } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Place, SavedPlaces } from "@/types/ride";

type QuickChipsProps = { saved: SavedPlaces | undefined; onSelect: (place: Place) => void };

export function QuickChips({ saved, onSelect }: QuickChipsProps) {
  const chips = [
    { label: "Home", icon: House, place: saved?.home },
    { label: "Work", icon: Briefcase, place: saved?.work },
  ];

  return (
    <div className="flex gap-2">
      {chips.map(({ label, icon: Icon, place }) => (
        <Button
          key={label}
          variant="outline"
          disabled={!place}
          onClick={() => place && onSelect(place)}
          aria-label={place ? `Ride to ${label}, ${place.address}` : `${label} is not set`}
          className="h-11 rounded-full px-5"
        >
          <Icon aria-hidden />
          {label}
        </Button>
      ))}
    </div>
  );
}
