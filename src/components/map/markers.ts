import { Marker, type Map } from "maplibre-gl";

import type { LngLat } from "@/types/ride";

export type MarkerKind = "pickup" | "dropoff" | "car";

const CAR_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 17h2v-5l-3-5H6l-3 5v5h2"/><path d="M3 12h18M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>';

const CLASSES: Record<MarkerKind, string> = {
  pickup: "size-5 rounded-full border-4 border-white bg-brand shadow-soft",
  dropoff: "size-5 border-4 border-white bg-[#111] shadow-soft",
  car: "flex size-10 items-center justify-center rounded-full bg-[#111] text-white shadow-soft",
};

const LABELS: Record<MarkerKind, string> = { pickup: "Pickup", dropoff: "Drop-off", car: "Your driver" };

export function addMarker(map: Map, kind: MarkerKind, at: LngLat): Marker {
  const element = document.createElement("div");
  element.className = CLASSES[kind];
  if (kind === "car") element.innerHTML = CAR_ICON;

  const marker = new Marker({ element }).setLngLat(at).addTo(map);
  element.setAttribute("role", "img");
  element.setAttribute("aria-label", LABELS[kind]);
  return marker;
}
