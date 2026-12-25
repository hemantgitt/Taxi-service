"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { findDriver } from "@/lib/mock/driver";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { driverFound, rideCancelled } from "@/store/ride-flow";

import { PanelTitle } from "./panel-title";
import { RideTypeIcon } from "./ride-type-icon";

export function SearchingPanel() {
  const dispatch = useAppDispatch();
  const { rideType, pickup } = useAppSelector((state) => state.rideFlow);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // Leaving this panel, including by cancelling, aborts the request.
    const controller = new AbortController();
    findDriver(rideType, pickup!.location, controller.signal)
      .then((driver) => dispatch(driverFound(driver)))
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [dispatch, rideType, pickup]);

  return (
    <div className="space-y-5 text-center">
      <PanelTitle>{failed ? "No driver found" : "Finding your driver"}</PanelTitle>
      <div className="relative mx-auto flex size-28 items-center justify-center">
        {!failed && (
          <>
            <span className="absolute inset-0 animate-ping rounded-full bg-brand/25 motion-reduce:animate-none" />
            <span className="absolute inset-4 animate-pulse rounded-full bg-brand-soft motion-reduce:animate-none" />
          </>
        )}
        <span className="relative flex size-14 items-center justify-center rounded-full bg-brand text-white">
          <RideTypeIcon type={rideType} className="size-7" />
        </span>
      </div>
      <p role="status" className="text-muted-foreground">
        {failed ? "Cancel and try again." : "Checking nearby drivers…"}
      </p>
      <Button variant="ghost" className="h-12 w-full rounded-(--radius-card) text-base" onClick={() => dispatch(rideCancelled())}>
        Cancel
      </Button>
    </div>
  );
}
