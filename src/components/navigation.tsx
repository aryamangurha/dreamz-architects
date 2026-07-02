"use client";

import { useEffect, useState } from "react";

export function Navigation() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Keep nav visible at the absolute top of the page
      if (currentScrollY < 50) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down - hide
        setVisible(false);
      } else {
        // Scrolling up - show
        setVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 mix-blend-difference px-6 py-6 md:px-12 md:py-8 flex justify-between items-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Elegant minimalist wordmark placeholder */}
      <a href="#" className="group flex items-center gap-3">
        <div className="w-5 h-5 border border-white flex items-center justify-center relative overflow-hidden">
          <div className="absolute w-full h-[0.5px] bg-white rotate-45" />
          <div className="absolute w-full h-[0.5px] bg-white -rotate-45" />
        </div>
        <span className="text-xs font-bold tracking-[0.3em] uppercase text-white">
          Dreamz
        </span>
      </a>

      {/* Nav links */}
      <div className="flex gap-8 md:gap-12">
        <a
          href="#projects"
          className="text-[11px] font-bold tracking-[0.2em] uppercase text-white hover:text-brass transition-colors duration-300"
        >
          Projects
        </a>
        <a
          href="#about"
          className="text-[11px] font-bold tracking-[0.2em] uppercase text-white hover:text-brass transition-colors duration-300"
        >
          About
        </a>
        <a
          href="#contact"
          className="text-[11px] font-bold tracking-[0.2em] uppercase text-white hover:text-brass transition-colors duration-300"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}
