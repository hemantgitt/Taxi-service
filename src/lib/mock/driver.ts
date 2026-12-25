import type { Driver, LngLat, RideTypeId } from "@/types/ride";

import { delay } from "./delay";

const VEHICLES: Record<RideTypeId, { name: string; vehicle: string; plate: string; rating: number }> = {
  bike: { name: "Imran Shaikh", vehicle: "Honda Shine, black", plate: "MH 01 AB 2741", rating: 4.8 },
  auto: { name: "Sunil Pawar", vehicle: "Bajaj RE, black and yellow", plate: "MH 02 CR 5190", rating: 4.7 },
  cab: { name: "Meera Iyer", vehicle: "Maruti Dzire, white", plate: "MH 47 K 8032", rating: 4.9 },
};

/** Stand-in for driver matching. */
export async function findDriver(rideType: RideTypeId, pickup: LngLat, signal?: AbortSignal): Promise<Driver> {
  await delay(2000, signal);

  return {
    ...VEHICLES[rideType],
    photoUrl: "/mock/driver.svg",
    otp: "4821",
    etaMinutes: 3,
    location: [pickup[0] + 0.006, pickup[1] + 0.004],
  };
}
