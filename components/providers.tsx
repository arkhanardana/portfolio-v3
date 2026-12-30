"use client";

import { Cursor } from "@/components/ui/cursor";
import Progress from "@/components/ui/progress";
import ReactLenis from "lenis/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Progress>
      <ReactLenis root className="tracking-wider">
        <Cursor />
        {children}
      </ReactLenis>
    </Progress>
  );
}
