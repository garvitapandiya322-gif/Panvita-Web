"use client";

import React from "react";
import { Reveal } from "@/components/ui/MotionPrimitives";

const visionPillars = [
  {
    title: "Built Around Real Habits",
    description:
      "We design around how Indian schools, shops, and communities already work—so teams adopt the software on day one without long training sessions.",
  },
  {
    title: "Mobile & WhatsApp Ready",
    description:
      "Removing desktop and app-download barriers so teachers, staff, and parents can act in seconds from any smartphone.",
  },
  {
    title: "Built for Accountability",
    description:
      "Clear fee tracking, approval safeguards, and CA-friendly accounting exports that give owners complete peace of mind.",
  },
];

export function FoundersNote() {
  return (
    <section
      id="founder-note"
      className="scroll-mt-24 py-20 sm:py-28 bg-white border-t border-[#EBEBEB]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-sm font-semibold text-[#E03E52]">Our Story</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222222] mt-2">
              Why we named it PanVita
            </h2>
          </div>

          <div className="rounded-3xl bg-[#F7F7F7] border border-[#EBEBEB] p-8 sm:p-12 md:p-14 text-center">
            <blockquote className="text-xl sm:text-2xl md:text-[28px] font-medium tracking-tight leading-relaxed text-[#222222] text-balance">
              &ldquo;The name <span className="font-bold">PanVita</span> unites two simple roots:{" "}
              <span className="font-bold text-[#E03E52]">Pan</span> (universal—spanning every town
              and district across India) and <span className="font-bold text-[#008A05]">Vita</span>{" "}
              (vitality—the living pulse of schools, families, and local commerce). Growing cities
              and institutions deserve software crafted specifically for their reality—not bloated
              enterprise tools nobody uses.&rdquo;
            </blockquote>

            <div className="mt-8 pt-6 border-t border-[#DDDDDD] flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-sm">
              <span className="font-bold text-[#222222]">PanVita Labs Founding Collective</span>
              <span className="hidden sm:inline text-[#DDDDDD]">•</span>
              <span className="text-[#6A6A6A]">Built in India, for Growing Businesses &amp; Institutions</span>
            </div>
          </div>

          <div id="vision" className="scroll-mt-24 mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {visionPillars.map((pillar) => (
              <div key={pillar.title} className="space-y-2">
                <h3 className="text-base font-bold text-[#222222]">{pillar.title}</h3>
                <p className="text-sm text-[#6A6A6A] leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
