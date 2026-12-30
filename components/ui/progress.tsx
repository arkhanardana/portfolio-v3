"use client";

import { useEffect, useState } from "react";
import PreLoading from "./pre-loading";

const Progress = ({ children }: { children: React.ReactNode }) => {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + Math.random() * 20, 100);
        if (next >= 100) {
          clearInterval(interval);
          timeoutId = setTimeout(() => setReady(true), 300);
        }
        return next;
      });
    }, 80);

    return () => {
      clearInterval(interval);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      {!ready && (
        <div className="fixed inset-0 z-50">
          <PreLoading progress={progress} />
        </div>
      )}
      {children}
    </>
  );
};

export default Progress;
