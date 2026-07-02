"use client";

import { useState, useEffect } from "react";
import gsap from "gsap";
import { Navigation } from "@/components/navigation";
import { Preloader } from "@/components/preloader";
import { projects } from "@/data/projects";
import Link from "next/link";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading) {
      // Fade in home content
      gsap.fromTo(
        "#main-content",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power3.out", delay: 0.2 }
      );
    }
  }, [loading]);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <div id="main-content" className="w-full min-h-screen flex flex-col bg-[#FAF8F5]">
          <Navigation />
          
          {/* Hero Section */}
          <header className="min-h-screen flex flex-col justify-between px-6 py-24 md:px-12 md:py-32 relative select-none">
            {/* Faint self-drawing vector lines in background */}
            <div className="absolute top-1/3 left-0 w-full h-[0.5px] bg-[#6A0E2A]/10 pointer-events-none" />
            <div className="absolute top-0 left-1/4 w-[0.5px] h-full bg-[#6A0E2A]/10 pointer-events-none" />
            
            <div className="flex flex-col mt-24">
              <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#6A0E2A] mb-3">
                Assembly // 01
              </span>
              <h1 className="text-6xl md:text-8xl font-light tracking-[-0.03em] leading-[0.9] text-[#1E1E1E]">
                DREAMZ
                <br />
                Architects
              </h1>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-12">
              <p className="text-[13px] md:text-sm font-light text-[#1E1E1E]/60 max-w-[320px] leading-relaxed">
                We combine creative spatial intelligence with engineering discipline to construct spaces that define how you experience living.
              </p>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1E1E1E]/40 mb-1">
                  Tagline Statement
                </span>
                <span className="text-[15px] font-medium tracking-tight text-[#1E1E1E]">
                  Designed for the Way You Live.
                </span>
              </div>
            </div>
          </header>

          {/* Section Divider */}
          <div className="px-6 md:px-12">
            <div className="hairline-h" />
          </div>

          {/* Projects Monograph Section */}
          <main id="projects" className="px-6 py-24 md:px-12 md:py-32 flex flex-col gap-24 md:gap-40">
            <div className="flex justify-between items-baseline mb-8">
              <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-[#1E1E1E]">
                Selected Works
              </h2>
              <Link 
                href="/projects" 
                className="text-[10px] font-bold tracking-[0.1em] text-[#6A0E2A] hover:text-brass transition-colors duration-300 uppercase"
              >
                View Full Archive →
              </Link>
            </div>

            {projects.slice(0, 3).map((project, idx) => (
              <Link
                key={idx}
                href={`/projects/${project.slug}`}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative group block"
                data-cursor="view"
              >
                {/* Horizontal divider for each project */}
                {idx > 0 && <div className="col-span-12 hairline-h mb-16" />}
                
                {/* Text Metadata Column */}
                <div className="md:col-span-4 flex flex-col justify-between h-full min-h-[220px]">
                  <div>
                    <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#6A0E2A]">
                      Case.0{idx + 1}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-light tracking-tight text-[#1E1E1E] mt-2 mb-4 leading-none transition-colors group-hover:text-[#6A0E2A]">
                      {project.title}
                    </h3>
                    <p className="text-xs font-light text-[#1E1E1E]/60 max-w-[280px] leading-relaxed mb-6">
                      {project.philosophy}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-[#1E1E1E]/10 pt-4">
                    <div className="flex justify-between text-[10px] font-bold tracking-[0.05em] uppercase text-[#1E1E1E]/55">
                      <span>Category</span>
                      <span className="text-[#1E1E1E]">{project.category}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold tracking-[0.05em] uppercase text-[#1E1E1E]/55">
                      <span>Location</span>
                      <span className="text-[#1E1E1E]">{project.location}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold tracking-[0.05em] uppercase text-[#1E1E1E]/55">
                      <span>Year</span>
                      <span className="text-[#1E1E1E]">{project.year}</span>
                    </div>
                  </div>
                </div>

                {/* Photography Spec Placeholder Column */}
                <div
                  className={`md:col-span-8 flex flex-col justify-between border border-[#1E1E1E]/15 bg-[#FAF8F5] p-6 relative overflow-hidden transition-all duration-500 ease-out group-hover:border-[#6A0E2A]/30 ${
                    project.aspectRatio === "portrait"
                      ? "aspect-[1/1.3] md:max-w-[480px] md:ml-auto"
                      : "aspect-[1.5/1]"
                  }`}
                >
                  {/* Blueprint Grid Lines inside placeholder */}
                  <div className="absolute inset-0 pointer-events-none opacity-20 flex flex-col justify-between p-4">
                    <div className="flex justify-between text-[8px] font-mono text-[#6A0E2A]">
                      <span>GRID_COORD_A</span>
                      <span>{project.aspectRatio.toUpperCase()}</span>
                    </div>
                    <div className="w-full border-b border-dashed border-[#6A0E2A]" />
                    <div className="flex justify-between text-[8px] font-mono text-[#6A0E2A]">
                      <span>SCALE_1:50</span>
                      <span>DREAMZ_ARCHITECTS</span>
                    </div>
                  </div>

                  {/* Header Spec Tag */}
                  <div className="flex justify-between items-start z-10">
                    <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#6A0E2A]">
                      Photography Directive
                    </span>
                    <span className="text-[9px] font-mono text-[#1E1E1E]/30">
                      SYS.SPEC // 2026
                    </span>
                  </div>

                  {/* Blueprint specs list */}
                  <div className="z-10 flex flex-col gap-3 my-8 max-w-[450px]">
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
                          Lighting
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

                  {/* Micro coordinate printout */}
                  <div className="flex justify-between items-end z-10 text-[8px] font-mono text-[#1E1E1E]/40 border-t border-[#1E1E1E]/5 pt-3">
                    <span>STATUS: PENDING_CMS_UPLOAD</span>
                    <span>W:{project.aspectRatio === "portrait" ? "1000px" : "1618px"} H:{project.aspectRatio === "portrait" ? "1300px" : "1000px"}</span>
                  </div>
                </div>
              </Link>
            ))}
          </main>

          {/* Section Divider */}
          <div className="px-6 md:px-12">
            <div className="hairline-h" />
          </div>

          {/* Philosophy Section */}
          <section id="about" className="px-6 py-24 md:px-12 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-8 items-start select-none">
            <div className="md:col-span-4">
              <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#6A0E2A]">
                Philosophy // 02
              </span>
              <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-[#1E1E1E] mt-3">
                How We Think
              </h2>
            </div>
            <div className="md:col-span-8 flex flex-col gap-12">
              <p className="text-2xl md:text-3xl font-light tracking-tight text-[#1E1E1E] leading-snug max-w-[620px]">
                "Architecture is not the addition of design. It is the subtraction of noise. We believe space should frame life, not dominate it."
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#1E1E1E]/10 pt-8 max-w-[620px]">
                <div className="flex flex-col gap-2">
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#1E1E1E]">
                    Spatial Intelligence
                  </h3>
                  <p className="text-[13px] font-light text-[#1E1E1E]/60 leading-relaxed">
                    Every spatial division is guided by natural vectors—maximizing airflow, optimizing sun alignment, and preserving proportional harmony.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#1E1E1E]">
                    Disciplined Execution
                  </h3>
                  <p className="text-[13px] font-light text-[#1E1E1E]/60 leading-relaxed">
                    By managing the entire construction lifecycle through detailed project schedules, we ensure drawings translate perfectly to physical reality.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section Divider */}
          <div className="px-6 md:px-12">
            <div className="hairline-h" />
          </div>

          {/* Contact Section */}
          <footer id="contact" className="px-6 py-24 md:px-12 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-12 items-start select-none bg-[#FAF8F5]">
            <div className="md:col-span-4">
              <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#6A0E2A]">
                Inquiries // 03
              </span>
              <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-[#1E1E1E] mt-3">
                Connect
              </h2>
            </div>
            <div className="md:col-span-8 flex flex-col md:flex-row justify-between gap-12">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold tracking-[0.1em] text-[#1E1E1E]/40 uppercase mb-1">
                    Studio Address
                  </span>
                  <p className="text-[13px] font-light text-[#1E1E1E] leading-relaxed">
                    210-211 Sahara Shopping Centre
                    <br />
                    Faizabad Road, Lucknow
                    <br />
                    Uttar Pradesh 226-016
                  </p>
                </div>

                <div className="flex flex-col">
                  <span className="text-[9px] font-bold tracking-[0.1em] text-[#1E1E1E]/40 uppercase mb-1">
                    Contact Coordinates
                  </span>
                  <a
                    href="mailto:parulgurha2018@gmail.com"
                    className="text-[13px] font-light text-[#1E1E1E] hover:text-[#6A0E2A] transition-colors"
                  >
                    parulgurha2018@gmail.com
                  </a>
                  <span className="text-[13px] font-light text-[#1E1E1E] mt-0.5">
                    +91 80521 96000
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-end text-right md:items-end">
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#1E1E1E]/40 mb-1">
                  Credentials
                </span>
                <p className="text-[10px] font-medium tracking-tight text-[#1E1E1E] max-w-[280px]">
                  Registered with Council of Architecture (COA) & Indian Institute of Interior Designers (IIID)
                </p>
                <span className="text-[9px] font-mono text-[#1E1E1E]/30 mt-8">
                  © 2026 DREAMZ Architects. All rights reserved.
                </span>
              </div>
            </div>
          </footer>
        </div>
      )}
    </>
  );
}
