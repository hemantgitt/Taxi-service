"use client";

import { useAppSelector } from "@/store/hooks";

import { ChoosePanel } from "./choose-panel";
import { HomePanel } from "./home-panel";
import { SearchPanel } from "./search-panel";
import { SearchingPanel } from "./searching-panel";
import { TripPanel } from "./trip-panel";

export function RideSheetContent({ expanded }: { expanded: boolean }) {
  const { step, searchOpen } = useAppSelector((state) => state.rideFlow);

  switch (step) {
    case "home":
      return searchOpen ? <SearchPanel /> : <HomePanel />;
    case "choose":
      return <ChoosePanel expanded={expanded} />;
    case "searching":
      return <SearchingPanel />;
    case "onTrip":
      return <TripPanel expanded={expanded} />;
  }
}
