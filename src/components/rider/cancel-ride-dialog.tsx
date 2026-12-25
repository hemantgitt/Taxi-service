"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

import { usePhoneFrame } from "./phone-frame";

export function CancelRideDialog({ onConfirm }: { onConfirm: () => void }) {
  const frame = usePhoneFrame();
  const action = "h-12 w-full rounded-(--radius-card) text-base";

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="link" className="h-11 w-full text-destructive" />}>
        Cancel ride
      </DialogTrigger>
      <DialogContent container={frame} showCloseButton={false} className="rounded-(--radius-card) p-5">
        <DialogTitle className="text-lg font-semibold">Cancel this ride?</DialogTitle>
        <DialogDescription>Your driver is already on the way.</DialogDescription>
        <DialogClose render={<Button className={action} />}>Keep ride</DialogClose>
        <Button variant="destructive" className={action} onClick={onConfirm}>
          Yes, cancel
        </Button>
      </DialogContent>
    </Dialog>
  );
}
