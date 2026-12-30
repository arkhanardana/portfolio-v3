"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function Cursor() {
  const cursor1Ref = useRef<HTMLDivElement>(null);
  const cursor2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip di perangkat layar sentuh (HP/tablet)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const cursor1 = cursor1Ref.current;
    const cursor2 = cursor2Ref.current;
    if (!cursor1 || !cursor2) return;

    // quickTo jauh lebih ringan daripada bikin gsap.to() baru tiap mousemove
    const xTo1 = gsap.quickTo(cursor1, "x", { duration: 0.1, ease: "power2.out" });
    const yTo1 = gsap.quickTo(cursor1, "y", { duration: 0.1, ease: "power2.out" });
    const xTo2 = gsap.quickTo(cursor2, "x", { duration: 0.3, ease: "power2.out" });
    const yTo2 = gsap.quickTo(cursor2, "y", { duration: 0.3, ease: "power2.out" });

    function handleMove(e: MouseEvent) {
      xTo1(e.clientX);
      yTo1(e.clientY);
      xTo2(e.clientX);
      yTo2(e.clientY);
    }

    // Event delegation: cukup 2 listener di document, nggak perlu loop semua elemen
    function handleMouseOver(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [role='button']")) {
        gsap.to(cursor2, { scale: 1.65, duration: 0.25, ease: "power2.out", overwrite: "auto" });
      }
    }

    function handleMouseOut(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [role='button']")) {
        gsap.to(cursor2, { scale: 1, duration: 0.25, ease: "power2.out", overwrite: "auto" });
      }
    }

    document.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return (
    <>
      <div ref={cursor1Ref} className="cursor cursor1 pointer-events-none" />
      <div ref={cursor2Ref} className="cursor cursor2 pointer-events-none" />
    </>
  );
}
