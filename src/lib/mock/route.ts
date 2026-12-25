import type { LngLat } from "@/types/ride";

/** A fake road-like line: a staircase between the two points. */
export function mockRoute(from: LngLat, to: LngLat): LngLat[] {
  const dLng = to[0] - from[0];
  const dLat = to[1] - from[1];
  const at = (x: number, y: number): LngLat => [from[0] + dLng * x, from[1] + dLat * y];

  return [from, at(0.15, 0), at(0.15, 0.3), at(0.45, 0.35), at(0.55, 0.7), at(0.85, 0.75), at(0.85, 1), to];
}

/** Rough straight-line distance, good enough for mock fares around Mumbai. */
export function mockDistanceKm(from: LngLat, to: LngLat): number {
  return Math.hypot((to[0] - from[0]) * 105, (to[1] - from[1]) * 111);
}
