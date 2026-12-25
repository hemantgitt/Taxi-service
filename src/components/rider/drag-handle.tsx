"use client";

import { useRef } from "react";

const DRAG_THRESHOLD = 40;

type DragHandleProps = {
  expanded: boolean;
  onExpandedChange?: (expanded: boolean) => void;
};

/** Drag up or down, tap, or press Enter to resize the sheet. */
export function DragHandle({ expanded, onExpandedChange }: DragHandleProps) {
  const startY = useRef<number | null>(null);
  const dragged = useRef(false);
  const bar = <span className="h-1.5 w-10 rounded-full bg-border" />;

  if (!onExpandedChange) {
    return <div aria-hidden className="flex h-6 shrink-0 items-center justify-center">{bar}</div>;
  }

  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-label={expanded ? "Collapse panel" : "Expand panel"}
      className="flex h-11 shrink-0 cursor-grab touch-none items-center justify-center rounded-t-(--radius-card) outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      onPointerDown={(event) => {
        startY.current = event.clientY;
        dragged.current = false;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={(event) => {
        if (startY.current === null) return;
        const distance = event.clientY - startY.current;
        startY.current = null;
        if (Math.abs(distance) < DRAG_THRESHOLD) return;
        dragged.current = true;
        onExpandedChange(distance < 0);
      }}
      onClick={() => {
        // A drag also ends in a click, which must not toggle back.
        if (!dragged.current) onExpandedChange(!expanded);
        dragged.current = false;
      }}
    >
      {bar}
    </button>
  );
}
