"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { Navigation } from "@/components/navigation";
import Link from "next/link";

export default function AboutPage() {
  useEffect(() => {
    // Fade in page content
    gsap.fromTo(
      "#about-page",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <div id="about-page" className="w-full min-h-screen bg-[#FAF8F5] flex flex-col">
      <Navigation />

      {/* Main header */}
      <header className="px-6 pt-32 pb-16 md:px-12 md:pt-40 md:pb-24 border-b border-[#1E1E1E]/10">
        <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#6A0E2A] mb-3 block">
          Philosophy // 03
        </span>
        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-[#1E1E1E] max-w-[620px] leading-tight">
          Restrained spaces.
          <br />
          Disciplined execution.
        </h1>
      </header>

      {/* Philosophy content */}
      <main className="px-6 py-16 md:px-12 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Core thinking block */}
        <div className="md:col-span-7 flex flex-col gap-8">
          <p className="text-xl md:text-2xl font-light text-[#1E1E1E] leading-relaxed max-w-[580px]">
            Established in Lucknow in 2007, DREAMZ Architects is a partnership practice built on the belief that premium design arises from restraint, materiality, and structural logic.
          </p>
          <p className="text-sm font-light text-[#1E1E1E]/60 leading-relaxed max-w-[520px]">
            We operate across a range of typologies—from luxury residential bungalows and corporate headquarters to large-scale public institutions and regional landscape planning. Our work is defined not by a specific style, but by a consistent approach: mapping environmental pathways, aligning architectural massing with natural forces, and enforcing a meticulous project schedule from the initial sketch to turnkey delivery.
          </p>

          {/* Vaastu Integration Section */}
          <div className="border border-[#1E1E1E]/10 bg-[#FAF8F5] p-6 max-w-[580px] mt-8">
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#6A0E2A]">
              Spatial Orientation // Vaastu
            </span>
            <h3 className="text-lg font-medium text-[#1E1E1E] mt-2 mb-3">
              Scientific Spatial Alignment
            </h3>
            <p className="text-xs font-light text-[#1E1E1E]/60 leading-relaxed">
              We treat Vaastu not as mystical ritual, but as spatial intelligence—integrating orientation, wind-flow maps, solar pathways, and mathematical proportions. This planning approach optimizes thermal comfort, natural illumination, and structural flow to improve overall resident well-being.
            </p>
          </div>
        </div>

        {/* Leadership & Credentials sidebar column */}
        <div className="md:col-span-5 flex flex-col gap-12 border-l border-[#1E1E1E]/10 pl-8 md:pl-12 h-full">
          <div>
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#1E1E1E]/40 mb-4 block">
              Leadership
            </span>
            <div className="flex flex-col gap-6">
              <div>
                <h4 className="text-sm font-medium text-[#1E1E1E]">Ar. Paarul Saxena</h4>
                <p className="text-[11px] font-bold tracking-[0.1em] text-[#6A0E2A] uppercase mt-1">
                  Principal Architect & Partner
                </p>
                <p className="text-xs font-light text-[#1E1E1E]/60 mt-2 leading-relaxed">
                  Holds a Master of Architecture (Thesis on Temple Design) and registered with the Indian Council of Architecture. Serving as Honorary Secretary of the IIID Lucknow Regional Chapter and Executive of the IIA UP Chapter.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-[#1E1E1E]">Anushka Gurha</h4>
                <p className="text-[11px] font-bold tracking-[0.1em] text-[#6A0E2A] uppercase mt-1">
                  Co-Partner & Execution Lead
                </p>
                <p className="text-xs font-light text-[#1E1E1E]/60 mt-2 leading-relaxed">
                  Manages the firm’s civil engineering execution schedules, material logistics pipelines, and turnkey quality control.
                </p>
              </div>
            </div>
          </div>

          <div>
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#1E1E1E]/40 mb-3 block">
              Firm Credentials
            </span>
            <ul className="text-xs font-light text-[#1E1E1E]/60 flex flex-col gap-2 leading-relaxed">
              <li>• Registered with Council of Architecture, India</li>
              <li>• Corporate Member: Indian Institute of Architects (IIA)</li>
              <li>• Member: Indian Institute of Interior Designers (IIID)</li>
              <li>• Established Lucknow Studio: Year 2007</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-12 md:px-12 md:py-16 border-t border-[#1E1E1E]/10 flex justify-between items-center bg-[#FAF8F5] select-none mt-auto">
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
