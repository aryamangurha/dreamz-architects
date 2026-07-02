"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [hoverState, setHoverState] = useState<"default" | "hover" | "view">("default");

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Use GSAP quickTo for smooth cursor lag
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power2.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power2.out" });

    const onMouseMove = (e: MouseEvent) => {
      // Offset cursor to align center
      xTo(e.clientX - 6);
      yTo(e.clientY - 6);
    };

    window.addEventListener("mousemove", onMouseMove);

    // Track hovered elements
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const closestLink = target.closest("a, button, [role='button']");
      const isProjectCard = target.closest("[data-cursor='view']");

      if (isProjectCard) {
        setHoverState("view");
      } else if (closestLink) {
        setHoverState("hover");
      } else {
        setHoverState("default");
      }
    };

    window.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden lg:flex items-center justify-center transition-all duration-300 ease-out ${
        hoverState === "view"
          ? "w-16 h-16 bg-white border border-white"
          : hoverState === "hover"
          ? "w-8 h-8 bg-white border border-white"
          : "bg-white"
      }`}
    >
      <span
        ref={textRef}
        className={`text-[9px] font-bold tracking-[0.2em] text-[#1E1E1E] uppercase select-none transition-opacity duration-200 ${
          hoverState === "view" ? "opacity-100" : "opacity-0"
        }`}
      >
        View
      </span>
    </div>
  );
}
