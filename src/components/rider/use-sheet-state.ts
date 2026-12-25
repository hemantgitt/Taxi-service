import { useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { searchClosed, searchOpened } from "@/store/ride-flow";

/** On home, expanding the sheet means searching. Elsewhere it shows or hides detail. */
export function useSheetState() {
  const dispatch = useAppDispatch();
  const { step, searchOpen } = useAppSelector((state) => state.rideFlow);
  const [collapsedStep, setCollapsedStep] = useState<string | null>(null);

  if (step === "home") {
    return {
      searchOpen,
      expanded: searchOpen,
      onExpandedChange: (next: boolean) => {
        if (next !== searchOpen) dispatch(next ? searchOpened() : searchClosed());
      },
    };
  }
  return {
    searchOpen,
    expanded: collapsedStep !== step,
    onExpandedChange:
      step === "searching" ? undefined : (next: boolean) => setCollapsedStep(next ? null : step),
  };
}
