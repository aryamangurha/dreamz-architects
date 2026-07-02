"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { Navigation } from "@/components/navigation";
import Link from "next/link";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    // Fade in page content
    gsap.fromTo(
      "#contact-page",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div id="contact-page" className="w-full min-h-screen bg-[#FAF8F5] flex flex-col">
      <Navigation />

      {/* Main header */}
      <header className="px-6 pt-32 pb-16 md:px-12 md:pt-40 md:pb-24 border-b border-[#1E1E1E]/10">
        <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#6A0E2A] mb-3 block">
          Inquiries // 04
        </span>
        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-[#1E1E1E] max-w-[620px] leading-tight">
          Connect with the Studio.
        </h1>
        <p className="text-sm font-light text-[#1E1E1E]/60 max-w-[400px] leading-relaxed mt-4">
          Tell us about your upcoming project. Let's arrange a consultation at our Lucknow head studio.
        </p>
      </header>

      {/* Main contact area */}
      <main className="px-6 py-16 md:px-12 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Contact Form Column */}
        <div className="md:col-span-7">
          {formSubmitted ? (
            <div className="border border-[#6A0E2A]/20 bg-[#FAF8F5] p-8 max-w-[580px]">
              <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#6A0E2A] mb-2 block">
                Submission Received
              </span>
              <h3 className="text-xl font-medium text-[#1E1E1E] mb-2">
                Inquiry Logged successfully.
              </h3>
              <p className="text-xs font-light text-[#1E1E1E]/60 leading-relaxed max-w-[420px]">
                We have registered your details in our system. Our principal coordination team will contact you at the provided email within 48 hours to schedule a consultation.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="mt-6 text-[10px] font-bold tracking-[0.15em] text-[#6A0E2A] uppercase border-b border-[#6A0E2A] pb-1 hover:text-brass hover:border-brass transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-[580px]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold tracking-[0.1em] text-[#1E1E1E]/50 uppercase">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    className="border border-[#1E1E1E]/15 bg-transparent px-4 py-3 text-sm font-light text-[#1E1E1E] focus:outline-none focus:border-[#6A0E2A] transition-colors"
                    placeholder="e.g. Paarul Saxena"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold tracking-[0.1em] text-[#1E1E1E]/50 uppercase">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    className="border border-[#1E1E1E]/15 bg-transparent px-4 py-3 text-sm font-light text-[#1E1E1E] focus:outline-none focus:border-[#6A0E2A] transition-colors"
                    placeholder="e.g. contact@domain.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold tracking-[0.1em] text-[#1E1E1E]/50 uppercase">
                  Project Type
                </label>
                <select className="border border-[#1E1E1E]/15 bg-[#FAF8F5] px-4 py-3 text-sm font-light text-[#1E1E1E] focus:outline-none focus:border-[#6A0E2A] transition-colors">
                  <option>Luxury Residential Bungalow</option>
                  <option>Corporate Workspace / Showroom</option>
                  <option>Institutional / Public Complex</option>
                  <option>Landscape Architecture Project</option>
                  <option>Other Structural Consultancy</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold tracking-[0.1em] text-[#1E1E1E]/50 uppercase">
                  Project Narrative
                </label>
                <textarea
                  required
                  rows={6}
                  className="border border-[#1E1E1E]/15 bg-transparent px-4 py-3 text-sm font-light text-[#1E1E1E] focus:outline-none focus:border-[#6A0E2A] transition-colors resize-none"
                  placeholder="Outline dimensions, location site details, and project objectives..."
                />
              </div>

              <button
                type="submit"
                className="self-start text-[11px] font-bold tracking-[0.2em] uppercase bg-[#1E1E1E] text-white hover:bg-[#6A0E2A] px-8 py-4 transition-colors select-none"
              >
                Submit Inquiry Specification
              </button>
            </form>
          )}
        </div>

        {/* Office Details & Blueprint Map Placeholder Column */}
        <div className="md:col-span-5 flex flex-col gap-8 border-l border-[#1E1E1E]/10 pl-8 md:pl-12">
          <div>
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#1E1E1E]/40 mb-3 block">
              Head Office Coordinates
            </span>
            <p className="text-[13px] font-light text-[#1E1E1E] leading-relaxed">
              210-211 Sahara Shopping Centre,
              <br />
              Faizabad Road, Lucknow,
              <br />
              Uttar Pradesh 226-016
            </p>
          </div>

          <div>
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#1E1E1E]/40 mb-3 block">
              Direct Channels
            </span>
            <div className="flex flex-col gap-1 text-[13px] font-light text-[#1E1E1E]">
              <span>Inquiries: +91 80521 96000</span>
              <span>General: parulgurha2018@gmail.com</span>
            </div>
          </div>

          {/* Minimal visual blueprint map placeholder */}
          <div className="border border-[#1E1E1E]/15 bg-[#FAF8F5] p-6 aspect-video relative overflow-hidden flex flex-col justify-between select-none">
            <div className="absolute inset-0 pointer-events-none opacity-20 flex flex-col justify-between p-4">
              <div className="text-[8px] font-mono text-[#6A0E2A]">MAP_COORDINATES // 26.879° N, 80.985° E</div>
              <div className="w-full border-b border-dashed border-[#6A0E2A]" />
              <div className="text-[8px] font-mono text-[#6A0E2A]">LUCKNOW_STUDIO_FOOTPRINT</div>
            </div>
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#6A0E2A] z-10">
              Site Location Map
            </span>
            <p className="text-[11px] font-light text-[#1E1E1E]/50 z-10 max-w-[280px]">
              Located in the Sahara Shopping Centre, Faizabad Road, directly accessible from Gomti Nagar and Central Lucknow corridors.
            </p>
            <span className="text-[8px] font-mono text-[#1E1E1E]/30 z-10">
              SYS.MAP // SCHEMATIC
            </span>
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
