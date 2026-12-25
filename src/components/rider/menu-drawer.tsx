"use client";

import { CircleHelp, Clock, Menu, Wallet, X } from "lucide-react";
import { toast } from "sonner";

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { APP_NAME } from "@/lib/brand";

import { MapButton } from "./map-button";
import { usePhoneFrame } from "./phone-frame";

const ITEMS = [
  { label: "Your trips", icon: Clock },
  { label: "Payment", icon: Wallet },
  { label: "Help", icon: CircleHelp },
];

export function MenuDrawer() {
  const frame = usePhoneFrame();
  const itemClass = "flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-base hover:bg-surface";

  return (
    <Sheet>
      <SheetTrigger render={<MapButton aria-label="Open menu" />}>
        <Menu />
      </SheetTrigger>
      <SheetContent side="left" container={frame} showCloseButton={false} className="p-4">
        <div className="flex items-center justify-between">
          <SheetTitle className="text-lg font-semibold">{APP_NAME}</SheetTitle>
          <SheetClose aria-label="Close menu" className="flex size-11 items-center justify-center rounded-full">
            <X className="size-5" />
          </SheetClose>
        </div>
        <SheetDescription className="sr-only">Account menu</SheetDescription>
        <ul>
          {ITEMS.map(({ label, icon: Icon }) => (
            <li key={label}>
              <button type="button" className={itemClass} onClick={() => toast(`${label} is coming soon`)}>
                <Icon className="size-5" aria-hidden />
                {label}
              </button>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}
