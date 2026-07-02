"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { Navigation } from "@/components/navigation";
import { projects } from "@/data/projects";
import Link from "next/link";

export default function ProjectsListing() {
  useEffect(() => {
    // Fade in content
    gsap.fromTo(
      "#projects-archive",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <div id="projects-archive" className="w-full min-h-screen bg-[#FAF8F5] flex flex-col">
      <Navigation />

      {/* Header spacer */}
      <header className="px-6 pt-32 pb-16 md:px-12 md:pt-40 md:pb-24 border-b border-[#1E1E1E]/10">
        <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#6A0E2A] mb-3 block">
          Archive // 02
        </span>
        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-[#1E1E1E]">
          Project Portfolio
        </h1>
        <p className="text-sm font-light text-[#1E1E1E]/60 max-w-[400px] leading-relaxed mt-4">
          A continuous record of our architectural, interior, landscape, and spatial execution designs.
        </p>
      </header>

      {/* Listing stream */}
      <main className="px-6 py-16 md:px-12 md:py-24 flex flex-col gap-24 md:gap-36">
        {projects.map((project, idx) => (
          <Link
            key={idx}
            href={`/projects/${project.slug}`}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative group block"
            data-cursor="view"
          >
            {/* Horizontal dividing gridline */}
            {idx > 0 && <div className="col-span-12 hairline-h mb-12" />}

            {/* Giant structural text background element (partially occluded by image) */}
            <div className="absolute right-0 bottom-0 pointer-events-none select-none overflow-hidden opacity-[0.02] hidden lg:block">
              <span className="text-[160px] font-bold tracking-tight uppercase leading-none text-[#1E1E1E] whitespace-nowrap">
                {project.title}
              </span>
            </div>

            {/* Text metadata */}
            <div className="md:col-span-4 flex flex-col justify-between h-full min-h-[160px] z-10">
              <div>
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#6A0E2A]">
                  Arch.0{idx + 1}
                </span>
                <h2 className="text-2xl md:text-3xl font-light tracking-tight text-[#1E1E1E] mt-2 mb-3 group-hover:text-[#6A0E2A] transition-colors leading-none">
                  {project.title}
                </h2>
                <span className="text-xs font-light text-[#1E1E1E]/60">
                  {project.location}
                </span>
              </div>

              <div className="flex gap-4 items-center mt-6">
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#6A0E2A]">
                  View Case Study
                </span>
                <div className="w-6 h-[0.5px] bg-[#6A0E2A] transition-all duration-300 group-hover:w-12" />
              </div>
            </div>

            {/* Thumbnail Box */}
            <div className="md:col-span-8 z-10">
              <div
                className={`border border-[#1E1E1E]/15 bg-[#FAF8F5] p-6 relative overflow-hidden transition-all duration-500 ease-out group-hover:border-[#6A0E2A]/30 ${
                  project.aspectRatio === "portrait"
                    ? "aspect-[1.618/1] md:aspect-[1/1.2] md:max-w-[360px] md:ml-auto"
                    : "aspect-[1.618/1]"
                }`}
              >
                {/* Simulated Blueprint drafting layout lines */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.15] flex flex-col justify-between p-4">
                  <div className="flex justify-between text-[8px] font-mono text-[#6A0E2A]">
                    <span>PLAN_VIEW // {project.year}</span>
                    <span>{project.category.toUpperCase()}</span>
                  </div>
                  <div className="w-full border-b border-dashed border-[#6A0E2A]/50" />
                  <div className="flex justify-between text-[8px] font-mono text-[#6A0E2A]">
                    <span>DREAMZ // DIGITAL_HQ</span>
                    <span>W:{project.aspectRatio === "portrait" ? "1000px" : "1618px"}</span>
                  </div>
                </div>

                <div className="flex flex-col h-full justify-between items-start">
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#6A0E2A] z-10">
                    Expected Composition Spec
                  </span>
                  <span className="text-sm font-light text-[#1E1E1E] leading-relaxed max-w-[420px] z-10 my-4">
                    "{project.comp}"
                  </span>
                  <span className="text-[8px] font-mono text-[#1E1E1E]/40 z-10 border-t border-[#1E1E1E]/10 pt-2 w-full">
                    PENDING IMAGE UPLOAD // {project.lens}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </main>

      {/* Back to Home footer */}
      <footer className="px-6 py-12 md:px-12 md:py-16 border-t border-[#1E1E1E]/10 flex justify-between items-center bg-[#FAF8F5] select-none">
        <Link
          href="/"
          className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E1E1E] hover:text-[#6A0E2A] transition-colors"
        >
          ← Return to Main
        </Link>
        <span className="text-[9px] font-mono text-[#1E1E1E]/30">
          © 2026 DREAMZ Architects.
        </span>
      </footer>
    </div>
  );
}
