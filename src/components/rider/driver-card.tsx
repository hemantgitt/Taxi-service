import { Star } from "lucide-react";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Driver } from "@/types/ride";

export function DriverCard({ driver }: { driver: Driver }) {
  return (
    <Card className="gap-3 rounded-(--radius-card) bg-surface p-4 ring-0">
      <div className="flex items-center gap-3">
        <Image src={driver.photoUrl} alt={`Photo of ${driver.name}`} width={56} height={56} unoptimized className="rounded-full" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-semibold">{driver.name}</p>
          <p className="flex items-center gap-1 text-sm">
            <Star className="size-4 fill-current" aria-hidden />
            <span className="sr-only">Rating</span>
            {driver.rating.toFixed(1)}
          </p>
        </div>
        <Badge className="h-auto rounded-full bg-brand-soft px-3 py-1.5 text-sm font-semibold text-ink">
          OTP <span className="tracking-widest tabular-nums">{driver.otp}</span>
        </Badge>
      </div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="truncate text-muted-foreground">{driver.vehicle}</span>
        <span className="shrink-0 rounded-md border bg-background px-2 py-1 font-semibold">{driver.plate}</span>
      </div>
    </Card>
  );
}
