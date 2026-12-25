import { useMemo } from "react";

import { CURRENT_LOCATION } from "@/lib/mock/places";
import { mockRoute } from "@/lib/mock/route";
import { useAppSelector } from "@/store/hooks";

/** What the map shows for the current step. Memoised so the camera stays put. */
export function useMapView() {
  const { step, pickup, dropoff, driver } = useAppSelector((state) => state.rideFlow);
  const from = (pickup ?? CURRENT_LOCATION).location;
  const to = step === "home" ? undefined : dropoff?.location;
  const car = step === "onTrip" ? driver?.location : undefined;

  return useMemo(() => {
    const route = to && step !== "onTrip" ? mockRoute(from, to) : undefined;
    const focus = car ? [from, car] : (route ?? [from]);
    return { pickup: from, dropoff: route ? to : undefined, car, route, focus };
  }, [step, from, to, car]);
}
