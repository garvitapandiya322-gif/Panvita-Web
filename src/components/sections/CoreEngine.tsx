"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, GitBranch, Mic, Network } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { showcaseBlurMap } from "@/data/showcase-blur";

const clientPromises = [
  {
    icon: Mic,
    title: "Quiet AI integration—no empty hype",
    subtitle: "Works in the background, plus custom agents on request",
    description:
      "We plug AI and agents quietly into your systems so daily voice notes, documents, and checks run smoothly without extra effort—and we build dedicated custom AI agents whenever you want one.",
    metric: "Works reliably anywhere",
  },
  {
    icon: Network,
    title: "Zero app-install friction for customers",
    subtitle: "WhatsApp-first & mobile-friendly",
    description:
      "Parents, diners, and members get secure one-tap links straight on WhatsApp or QR codes—no forgotten passwords or heavy downloads.",
    metric: "Higher customer adoption",
  },
  {
    icon: GitBranch,
    title: "Strict privacy & audit accountability",
    subtitle: "Financial & role-based safeguards",
    description:
      "Every staff role sees only what they should, discounts require owner approval, and every receipt or edit is safely recorded.",
    metric: "Protected data & finances",
  },
];

const deliverySteps = [
  {
    step: "01",
    title: "Understand Your Workflow",
    detail: "We review your current registers, spreadsheets, staff roles, and billing rules in a short call.",
  },
  {
    step: "02",
    title: "Interactive Preview",
    detail: "You test working screens with your real workflows within weeks—not months of waiting.",
  },
  {
    step: "03",
    title: "Data Migration & Testing",
    detail: "We import your existing Excel data, verify permissions, and test on mobile and desktop.",
  },
  {
    step: "04",
    title: "Launch & Ongoing Support",
    detail: "Smooth team onboarding with full source ownership or ongoing support as you grow.",
  },
];

const techList = [
  "Next.js & React",
  "TypeScript",
  "Node.js / NestJS",
  "PostgreSQL & Neon",
  "Android & PWA Mobile",
  "Google Gemini AI",
  "WhatsApp & UPI",
  "Tally Prime Export",
];

export function CoreEngine() {
  return (
    <section
      id="core-tech"
      className="scroll-mt-24 py-20 sm:py-24 bg-[#F7F7F7] border-t border-[#EBEBEB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <Reveal>
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#E03E52]">Why Clients Trust PanVita Labs</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222222] mt-1">
              Built for real-world reliability
            </h2>
            <p className="text-base text-[#6A6A6A] mt-2 leading-relaxed">
              Whether you choose a ready-made platform or commission a custom build, every product
              follows three practical commitments.
            </p>
          </div>

          {/* Umbrella Architecture Spotlight Visual */}
          <div className="mb-10 rounded-3xl overflow-hidden border border-[#EBEBEB] bg-white shadow-airbnb-soft">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/showcase/panvita-umbrella-spotlight.webp"
                alt="PanVita Solutions full-stack architecture connecting custom client delivery with 12 shipped and pipeline products"
                fill
                loading="lazy"
                decoding="async"
                placeholder={showcaseBlurMap["/images/showcase/panvita-umbrella-spotlight.webp"] ? "blur" : "empty"}
                blurDataURL={showcaseBlurMap["/images/showcase/panvita-umbrella-spotlight.webp"]}
                sizes="(max-width: 1280px) 100vw, 1216px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {clientPromises.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white border border-[#EBEBEB] p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] border border-[#EBEBEB] flex items-center justify-center text-[#222222]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="text-xs font-semibold text-[#6A6A6A]">{pillar.subtitle}</div>
                    <h3 className="text-lg font-bold text-[#222222] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#6A6A6A] leading-relaxed">{pillar.description}</p>
                  </div>

                  <div className="pt-4 border-t border-[#EBEBEB] text-xs font-semibold text-[#222222]">
                    {pillar.metric}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* 4-Step Delivery Process */}
        <Reveal>
          <h3 className="text-lg font-bold text-[#222222] mb-6">How we work with clients</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {deliverySteps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl bg-white border border-[#EBEBEB] p-5 space-y-2"
              >
                <span className="text-xs font-mono font-bold text-[#E03E52]">{s.step}</span>
                <h4 className="text-base font-bold text-[#222222]">{s.title}</h4>
                <p className="text-xs sm:text-sm text-[#6A6A6A] leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Compact Technology Strip for Technical Evaluators */}
        <Reveal>
          <div className="rounded-2xl bg-white border border-[#EBEBEB] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="text-sm font-bold text-[#222222] shrink-0">
              Modern Technologies We Deliver With
            </div>
            <div className="flex flex-wrap gap-2">
              {techList.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7F7F7] border border-[#EBEBEB] text-xs font-medium text-[#222222]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#008A05]" aria-hidden="true" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
