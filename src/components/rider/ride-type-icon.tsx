import { Bike, CarFront, CarTaxiFront } from "lucide-react";

import type { RideTypeId } from "@/types/ride";

const ICONS = { bike: Bike, auto: CarTaxiFront, cab: CarFront };

export function RideTypeIcon({ type, className }: { type: RideTypeId; className?: string }) {
  const Icon = ICONS[type];
  return <Icon className={className} aria-hidden />;
}
