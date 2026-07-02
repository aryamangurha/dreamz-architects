"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [filledCount, setFilledCount] = useState(0);

  useEffect(() => {
    // Fill the 10 bars sequentially
    const interval = setInterval(() => {
      setFilledCount((prev) => {
        if (prev >= 10) {
          clearInterval(interval);
          return 10;
        }
        return prev + 1;
      });
    }, 150); // 10 * 150ms = 1.5 seconds loading time

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (filledCount === 10) {
      // Animate preloader out
      const ctx = gsap.context(() => {
        gsap.to("#preloader-container", {
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          onComplete: onComplete,
        });
      });
      return () => ctx.revert();
    }
  }, [filledCount, onComplete]);

  return (
    <div
      id="preloader-container"
      className="fixed inset-0 z-[9999] bg-[#FAF8F5] flex flex-col items-center justify-center px-6"
    >
      <div className="flex flex-col items-center gap-8 max-w-[280px] w-full">
        {/* Minimal logo placeholder */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border border-[#1E1E1E] flex items-center justify-center relative">
            <div className="absolute w-full h-[0.5px] bg-[#1E1E1E] rotate-45" />
            <div className="absolute w-full h-[0.5px] bg-[#1E1E1E] -rotate-45" />
          </div>
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#1E1E1E]">
            Dreamz
          </span>
        </div>

        {/* 10 Architectural Modules grid */}
        <div className="grid grid-cols-10 gap-[3px] w-full h-[60px]">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="border border-[#1E1E1E]/10 relative h-full w-full"
            >
              <div
                className="absolute bottom-0 left-0 w-full bg-[#6A0E2A] transition-all duration-300 ease-out"
                style={{
                  height: i < filledCount ? "100%" : "0%",
                }}
              />
            </div>
          ))}
        </div>

        {/* Micro coordinate label */}
        <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#1E1E1E]/40 select-none">
          Grid.Assembly // 0{filledCount}
        </span>
      </div>
    </div>
  );
}
