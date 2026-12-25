"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetRideOptionsQuery } from "@/store/ride-api";
import { rideRequested, rideTypeSelected } from "@/store/ride-flow";

import { PanelTitle } from "./panel-title";
import { RideOptionCard } from "./ride-option-card";

export function ChoosePanel({ expanded }: { expanded: boolean }) {
  const dispatch = useAppDispatch();
  const { pickup, dropoff, rideType } = useAppSelector((state) => state.rideFlow);
  const { currentData: options, isFetching, isError, refetch } = useGetRideOptionsQuery({
    from: pickup!.location,
    to: dropoff!.location,
  });
  const selected = options?.find((option) => option.id === rideType);
  // Collapsed, only the selected ride stays on screen.
  const visible = expanded ? options : selected && [selected];

  return (
    <div className="space-y-3">
      <PanelTitle>Choose a ride</PanelTitle>
      <p className="truncate text-sm text-muted-foreground">
        {pickup!.name} to {dropoff!.name}
      </p>
      {isFetching && !options && (
        <div role="status" aria-label="Loading ride options" className="space-y-2">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-[4.5rem] rounded-(--radius-card)" />
          ))}
        </div>
      )}
      {isError && (
        <p role="alert" className="py-2 text-sm">
          Could not load rides.{" "}
          <button type="button" className="min-h-11 font-semibold underline" onClick={refetch}>Try again</button>
        </p>
      )}
      {options?.length === 0 && <p className="py-4 text-muted-foreground">No rides available right now.</p>}
      <fieldset className="space-y-2">
        <legend className="sr-only">Ride type</legend>
        {visible?.map((option) => (
          <RideOptionCard key={option.id} option={option} selected={option.id === rideType} onSelect={() => dispatch(rideTypeSelected(option.id))} />
        ))}
      </fieldset>
      <Button className="h-14 w-full rounded-(--radius-card) text-base font-semibold" disabled={!selected} onClick={() => dispatch(rideRequested())}>
        {selected ? `Confirm ${selected.name}` : "Confirm"}
      </Button>
    </div>
  );
}
