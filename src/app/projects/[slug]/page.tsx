"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { Navigation } from "@/components/navigation";
import { projects } from "@/data/projects";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

export default function ProjectDetail() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  const [activeStep, setActiveStep] = useState<string | null>("imagine");

  useEffect(() => {
    if (!project) {
      router.push("/projects");
      return;
    }

    // Fade in page contents
    gsap.fromTo(
      "#project-detail-view",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, [project, router]);

  if (!project) return null;

  // Next project logic for sequential sliding
  const nextProject = projects[(projectIndex + 1) % projects.length];

  const toggleStep = (step: string) => {
    setActiveStep(activeStep === step ? null : step);
  };

  return (
    <div id="project-detail-view" className="w-full min-h-screen bg-[#FAF8F5] flex flex-col">
      <Navigation />

      {/* Main detail grid */}
      <main className="px-6 pt-32 pb-16 md:px-12 md:pt-40 md:pb-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Title and metadata block */}
        <header className="md:col-span-5 flex flex-col justify-between min-h-[50vh]">
          <div>
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#6A0E2A]">
              Case Study // {project.category}
            </span>
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-[#1E1E1E] mt-3 leading-none">
              {project.title}
            </h1>
            <p className="text-sm font-light text-[#1E1E1E]/60 max-w-[360px] leading-relaxed mt-6">
              {project.overview}
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#1E1E1E]/10 pt-6 mt-12 max-w-[360px]">
            <div className="flex justify-between text-[11px] font-bold tracking-[0.1em] uppercase text-[#1E1E1E]/50">
              <span>Location</span>
              <span className="text-[#1E1E1E]">{project.location}</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold tracking-[0.1em] uppercase text-[#1E1E1E]/50">
              <span>Year Completed</span>
              <span className="text-[#1E1E1E]">{project.year}</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold tracking-[0.1em] uppercase text-[#1E1E1E]/50">
              <span>Orientation Spec</span>
              <span className="text-[#1E1E1E]">Vaastu Harmonized</span>
            </div>
          </div>
        </header>

        {/* Large Blueprint / Camera Spec Placeholder */}
        <div className="md:col-span-7 w-full">
          <div
            className={`border border-[#1E1E1E]/15 bg-[#FAF8F5] p-8 relative overflow-hidden transition-all duration-500 ${
              project.aspectRatio === "portrait"
                ? "aspect-[1/1.3] md:max-w-[520px] md:ml-auto"
                : "aspect-[1.618/1]"
            }`}
          >
            {/* Fine drafting line vectors */}
            <div className="absolute inset-0 pointer-events-none opacity-20 flex flex-col justify-between p-4">
              <div className="flex justify-between text-[8px] font-mono text-[#6A0E2A]">
                <span>ELEVATION_SPEC // CASE.0{projectIndex + 1}</span>
                <span>{project.aspectRatio.toUpperCase()}</span>
              </div>
              <div className="w-full border-b border-dashed border-[#6A0E2A]" />
              <div className="flex justify-between text-[8px] font-mono text-[#6A0E2A]">
                <span>SCALE_ASPECT_RATIO</span>
                <span>DREAMZ_STUDIO</span>
              </div>
            </div>

            <div className="flex flex-col h-full justify-between relative z-10">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#6A0E2A]">
                  Photography Directive Specs
                </span>
                <span className="text-[9px] font-mono text-[#1E1E1E]/30">
                  SYS.SPEC // 2026
                </span>
              </div>

              <div className="flex flex-col gap-4 my-8 max-w-[450px]">
                <div className="flex flex-col border-l border-[#6A0E2A] pl-4">
                  <span className="text-[9px] font-bold tracking-[0.1em] text-[#1E1E1E]/40 uppercase">
                    Expected Composition
                  </span>
                  <span className="text-xs font-medium text-[#1E1E1E]">
                    {project.comp}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 border-l border-[#6A0E2A] pl-4">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold tracking-[0.1em] text-[#1E1E1E]/40 uppercase">
                      Height
                    </span>
                    <span className="text-xs font-medium text-[#1E1E1E]">
                      {project.height}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold tracking-[0.1em] text-[#1E1E1E]/40 uppercase">
                      Lens / Focal Length
                    </span>
                    <span className="text-xs font-medium text-[#1E1E1E]">
                      {project.lens}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 border-l border-[#6A0E2A] pl-4">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold tracking-[0.1em] text-[#1E1E1E]/40 uppercase">
                      Lighting direction
                    </span>
                    <span className="text-xs font-medium text-[#1E1E1E]">
                      {project.lighting}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold tracking-[0.1em] text-[#1E1E1E]/40 uppercase">
                      Desired Mood
                    </span>
                    <span className="text-xs font-medium text-[#1E1E1E]">
                      {project.mood}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-end text-[8px] font-mono text-[#1E1E1E]/40 border-t border-[#1E1E1E]/10 pt-3">
                <span>STATUS: PENDING_CMS_UPLOAD</span>
                <span>W:{project.aspectRatio === "portrait" ? "1000px" : "1618px"} H:{project.aspectRatio === "portrait" ? "1300px" : "1000px"}</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Interactive Service Journey Block (Inline Integration) */}
      <section className="px-6 py-16 md:px-12 md:py-24 border-t border-[#1E1E1E]/10 bg-[#FAF8F5]">
        <div className="max-w-[720px] mx-auto">
          <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#6A0E2A] mb-8 block text-center">
            Capability Assembly Journey
          </span>

          <div className="flex flex-col border border-[#1E1E1E]/10">
            {(Object.keys(project.journey) as Array<keyof typeof project.journey>).map((stage, sIdx) => {
              const isActive = activeStep === stage;
              const titles = {
                imagine: "01 // Imagine (Analysis & Feasibility)",
                design: "02 // Design (Drafting & Space Planning)",
                develop: "03 // Develop (BIM & 3D Prototyping)",
                execute: "04 // Execute (Structural Realization)",
                deliver: "05 // Deliver (Turnkey Handover)",
              };

              return (
                <div key={stage} className="border-b border-[#1E1E1E]/10 last:border-b-0">
                  <button
                    onClick={() => toggleStep(stage)}
                    className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-[#1E1E1E]/5 transition-colors select-none"
                  >
                    <span className="text-sm font-medium tracking-tight text-[#1E1E1E]">
                      {titles[stage]}
                    </span>
                    <span className="text-xs text-[#6A0E2A]">
                      {isActive ? "Collapse —" : "Expand +"}
                    </span>
                  </button>
                  <div
                    className={`px-6 overflow-hidden transition-all duration-500 ease-in-out ${
                      isActive ? "max-h-[160px] pb-6 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-xs font-light text-[#1E1E1E]/60 leading-relaxed pl-8 border-l border-[#6A0E2A]">
                      {project.journey[stage]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Next Project sequential slide navigation */}
      <Link
        href={`/projects/${nextProject.slug}`}
        className="px-6 py-24 md:px-12 md:py-32 border-t border-[#1E1E1E]/10 flex flex-col items-center justify-center text-center group bg-[#FAF8F5] select-none cursor-pointer"
      >
        <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#6A0E2A] mb-3">
          Next Project
        </span>
        <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#1E1E1E] group-hover:text-[#6A0E2A] transition-colors leading-none">
          {nextProject.title}
        </h2>
        <div className="w-12 h-[0.5px] bg-[#6A0E2A] mt-6 transition-all duration-500 group-hover:w-24" />
      </Link>

      {/* Footer */}
      <footer className="px-6 py-12 md:px-12 md:py-16 border-t border-[#1E1E1E]/10 flex justify-between items-center bg-[#FAF8F5] select-none mt-auto">
        <Link
          href="/projects"
          className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E1E1E] hover:text-[#6A0E2A] transition-colors"
        >
          ← Return to Archive
        </Link>
        <span className="text-[9px] font-mono text-[#1E1E1E]/30">
          © 2026 DREAMZ Architects.
        </span>
      </footer>
    </div>
  );
}
