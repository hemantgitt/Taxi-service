"use client";

import { createContext, useContext, useState } from "react";

const FrameContext = createContext<HTMLElement | null>(null);

/** The frame element, used to keep drawers and dialogs inside the "phone". */
export const usePhoneFrame = () => useContext(FrameContext);

/** Full screen on mobile, a centred phone-width column on larger screens. */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);

  return (
    <div className="flex h-dvh justify-center bg-surface">
      {/* The transform makes this the containing block for fixed overlays. */}
      <div
        ref={setFrame}
        className="relative h-full w-full max-w-[430px] transform-[translateZ(0)] overflow-hidden bg-background min-[431px]:border-x"
      >
        <FrameContext.Provider value={frame}>{children}</FrameContext.Provider>
      </div>
    </div>
  );
}
