"use client";

import { useLenis } from "lenis/react";

type ScrollLinkProps = {
  to: string;
  duration?: number; // dalam detik (Lenis pakai detik, bukan ms)
  offset?: number;
  className?: string;
  children: React.ReactNode;
};

export function ScrollLink({ to, duration = 2, offset = 0, className, children }: ScrollLinkProps) {
  const lenis = useLenis();
  const target = to.startsWith("#") ? to : `#${to}`;

  return (
    <a
      href={target}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        lenis?.scrollTo(target, { duration, offset });
      }}>
      {children}
    </a>
  );
}
