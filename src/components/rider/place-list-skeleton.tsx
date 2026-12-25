import { Skeleton } from "@/components/ui/skeleton";

export function PlaceListSkeleton({ rows = 2 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading places">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex min-h-14 items-center gap-3 py-2">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-2/5" />
            <Skeleton className="h-3 w-3/5" />
          </div>
        </div>
      ))}
    </div>
  );
}
