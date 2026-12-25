"use client";

import dynamic from "next/dynamic";

import { Skeleton } from "@/components/ui/skeleton";

/** MapLibre needs the browser, so the map is never server rendered. */
export const RideMap = dynamic(() => import("./ride-map"), {
  ssr: false,
  loading: () => <Skeleton className="absolute inset-0 rounded-none" />,
});
