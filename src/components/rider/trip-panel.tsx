"use client";

import { MessageSquare, Phone } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { rideCancelled } from "@/store/ride-flow";

import { CancelRideDialog } from "./cancel-ride-dialog";
import { DriverCard } from "./driver-card";
import { PanelTitle } from "./panel-title";

export function TripPanel({ expanded }: { expanded: boolean }) {
  const dispatch = useAppDispatch();
  const driver = useAppSelector((state) => state.rideFlow.driver)!;
  const action = "h-12 flex-1 rounded-(--radius-card) text-base";

  return (
    <div className="space-y-3">
      <PanelTitle>Arriving in {driver.etaMinutes} min</PanelTitle>
      <DriverCard driver={driver} />
      {expanded && (
        <>
          <div className="flex gap-3">
            <Button className={action} onClick={() => toast("Calling is not available yet")}>
              <Phone aria-hidden />
              Call
            </Button>
            <Button variant="outline" className={action} onClick={() => toast("Messaging is not available yet")}>
              <MessageSquare aria-hidden />
              Message
            </Button>
          </div>
          <CancelRideDialog onConfirm={() => dispatch(rideCancelled())} />
        </>
      )}
    </div>
  );
}
