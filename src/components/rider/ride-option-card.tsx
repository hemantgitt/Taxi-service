import { User } from "lucide-react";

import { formatPaise } from "@/lib/money";
import type { RideOption } from "@/types/ride";

import { RideTypeIcon } from "./ride-type-icon";

type RideOptionCardProps = { option: RideOption; selected: boolean; onSelect: () => void };

/** A native radio button styled as a card, so arrow keys work. */
export function RideOptionCard({ option, selected, onSelect }: RideOptionCardProps) {
  return (
    <label className="flex min-h-16 cursor-pointer items-center gap-4 rounded-(--radius-card) border-2 border-transparent bg-surface px-4 py-3 has-checked:border-ink has-checked:bg-background has-focus-visible:ring-2 has-focus-visible:ring-ring">
      <input type="radio" name="ride-type" className="sr-only" checked={selected} onChange={onSelect} />
      <RideTypeIcon type={option.id} className="size-8 shrink-0" />
      <span className="flex-1">
        <span className="flex items-center gap-2 font-semibold">
          {option.name}
          <span className="flex items-center gap-0.5 text-sm font-normal text-muted-foreground">
            <User className="size-3.5" aria-hidden />
            {option.seats}
            <span className="sr-only">{option.seats === 1 ? "seat" : "seats"}</span>
          </span>
        </span>
        <span className="block text-sm text-muted-foreground">{option.etaMinutes} min away</span>
      </span>
      <span className="text-lg font-semibold tabular-nums">{formatPaise(option.farePaise)}</span>
    </label>
  );
}
