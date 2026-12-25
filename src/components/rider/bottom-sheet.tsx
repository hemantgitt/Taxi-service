"use client";

import { useEffect, useRef } from "react";
import { cn } from "cn";

import { DragHandle } from "./drag-handle";

type BottomSheetProps = {
  children: React.ReactNode;
  label: string;
  /** Omit `onExpandedChange` for a sheet that cannot be resized. */
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Take the full height when expanded. */
  fill?: boolean;
  onHeightChange?: (height: number) => void;
};

/** A non-modal sheet: the map behind it stays usable. */
export function BottomSheet({ children, label, expanded = false, onExpandedChange, fill, onHeightChange }: BottomSheetProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !onHeightChange) return;
    const observer = new ResizeObserver(() => onHeightChange(element.offsetHeight));
    observer.observe(element);
    return () => observer.disconnect();
  }, [onHeightChange]);

  return (
    <section
      ref={ref}
      aria-label={label}
      className={cn(
        "absolute inset-x-0 bottom-0 z-10 flex max-h-[calc(100%-0.5rem)] flex-col rounded-t-(--radius-card) bg-background shadow-soft",
        fill && expanded && "h-[calc(100%-0.5rem)]",
      )}
    >
      <DragHandle expanded={expanded} onExpandedChange={onExpandedChange} />
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        {children}
      </div>
    </section>
  );
}
