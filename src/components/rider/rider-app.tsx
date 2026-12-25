"use client";

import { ArrowLeft } from "lucide-react";
import { useState } from "react";

import { RideMap } from "@/components/map";
import { APP_NAME } from "@/lib/brand";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { routeEdited } from "@/store/ride-flow";

import { BottomSheet } from "./bottom-sheet";
import { MapButton } from "./map-button";
import { MenuDrawer } from "./menu-drawer";
import { RideSheetContent } from "./ride-sheet-content";
import { useMapView } from "./use-map-view";
import { useSheetState } from "./use-sheet-state";

export function RiderApp() {
  const dispatch = useAppDispatch();
  const step = useAppSelector((state) => state.rideFlow.step);
  const [sheetHeight, setSheetHeight] = useState(0);
  const sheet = useSheetState();
  const view = useMapView();

  return (
    <main className="absolute inset-0">
      <h1 className="sr-only">{APP_NAME} rider</h1>
      <RideMap {...view} bottomInset={sheetHeight} />
      {step === "home" && !sheet.searchOpen && <MenuDrawer />}
      {step === "choose" && (
        <MapButton aria-label="Back to destination search" onClick={() => dispatch(routeEdited())}>
          <ArrowLeft />
        </MapButton>
      )}
      <BottomSheet
        label="Ride panel"
        expanded={sheet.expanded}
        onExpandedChange={sheet.onExpandedChange}
        fill={step === "home"}
        onHeightChange={setSheetHeight}
      >
        <RideSheetContent expanded={sheet.expanded} />
      </BottomSheet>
    </main>
  );
}
