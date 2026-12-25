"use client";

import { useEffect, useRef } from "react";

/** A panel heading that takes focus on mount, so screen readers follow step changes. */
export function PanelTitle({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);

  return (
    <h2 ref={ref} tabIndex={-1} className="text-xl font-semibold tracking-tight outline-none">
      {children}
    </h2>
  );
}
