"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Layers,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  allProductNamesForSelect,
  pipelineProducts,
  type ProductCategory,
  type ProductStage,
} from "@/data/portfolio";
import { showcaseBlurMap } from "@/data/showcase-blur";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { PartnerModal } from "@/components/modals/PartnerModal";
import { buildWhatsAppUrl } from "@/lib/contact";

type PipelineStageGroup = "all" | "pilot-ready" | "in-pipeline" | "concept";
type SectorFilter = "all" | ProductCategory;

const stageDefinitions: {
  stage: string;
  badgeClass: string;
  summary: string;
}[] = [
  {
    stage: "Ready for Pilot",
    badgeClass: "bg-[#008A05]/10 text-[#008A05] border-[#008A05]/25",
    summary: "Working core built and ready to onboard a first town or organization in ~2 weeks.",
  },
  {
    stage: "Pilot Seeking",
    badgeClass: "bg-[#E03E52]/10 text-[#E03E52] border-[#E03E52]/25",
    summary: "Workflows engineered; actively matching with a founding launch partner to go live.",
  },
  {
    stage: "In Pipeline",
    badgeClass: "bg-[#222222]/10 text-[#222222] border-[#222222]/20",
    summary: "Blueprints and modular components active—accelerated in 3–4 weeks for pilot partners.",
  },
  {
    stage: "Concept Stage",
    badgeClass: "bg-[#F7F7F7] text-[#6A6A6A] border-[#DDDDDD]",
    summary: "Open architecture blueprint available for early co-building or joint custom builds.",
  },
];

function getStageBadgeStyle(stage: ProductStage) {
  if (stage === "Ready for Pilot") {
    return "bg-[#008A05]/10 text-[#008A05] border-[#008A05]/25";
  }
  if (stage === "Pilot Seeking") {
    return "bg-[#E03E52]/10 text-[#E03E52] border-[#E03E52]/25";
  }
  if (stage === "In Pipeline") {
    return "bg-[#222222] text-white border-[#222222]";
  }
  return "bg-[#F7F7F7] text-[#6A6A6A] border-[#DDDDDD]";
}

/**
 * Interactive /pipeline showcase rendering full specs, pilot partner requirements,
 * stage definitions, and scoped pilot inquiry modal triggers for all 7 pipeline ventures.
 */
export function PipelineShowcaseClient() {
  const [stageGroup, setStageGroup] = useState<PipelineStageGroup>("all");
  const [sectorFilter, setSectorFilter] = useState<SectorFilter>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState("City OS (Ready for Pilot)");
  const [modalMessage, setModalMessage] = useState("");
  const [modalKey, setModalKey] = useState(0);

  const openPilotModal = (productName: string, stage: string, customNote?: string) => {
    const label = `${productName} (${stage})`;
    const matched =
      allProductNamesForSelect.find((opt) =>
        opt.toLowerCase().includes(productName.toLowerCase())
      ) ?? label;
    setSelectedInterest(matched);
    setModalMessage(
      customNote ??
        `We are interested in joining as a founding pilot partner for ${productName} (${stage}).`
    );
    setModalKey((k) => k + 1);
    setIsModalOpen(true);
  };

  const filteredProducts = pipelineProducts.filter((item) => {
    const matchesStage =
      stageGroup === "all"
        ? true
        : stageGroup === "pilot-ready"
        ? item.stage === "Ready for Pilot" || item.stage === "Pilot Seeking"
        : stageGroup === "in-pipeline"
        ? item.stage === "In Pipeline"
        : item.stage === "Concept Stage";
    const matchesSector = sectorFilter === "all" || item.category === sectorFilter;
    return matchesStage && matchesSector;
  });

  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col">
      <Navbar
        onOpenEnquiryModal={() =>
          openPilotModal(
            "Custom Software / New Venture Partnership",
            "Custom Build",
            "Looking to partner on a pipeline venture or accelerate a custom build."
          )
        }
      />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero */}
        <section className="border-b border-[#EBEBEB] bg-gradient-to-b from-white via-[#FFFDFD] to-[#F7F7F7]/60 pb-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EBEBEB] shadow-airbnb-soft text-xs font-semibold text-[#E03E52]">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PanVita Labs · Pilot &amp; Early-Access Program</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#222222]">
                Upcoming products in pipeline &amp; pilot stage
              </h1>

              <p className="text-base sm:text-lg text-[#6A6A6A] leading-relaxed">
                Alongside our 5 shipped platforms and custom engineering services, PanVita Labs is
                actively bringing 7 specialized products to market. Become a founding pilot partner
                to tailor features around your real daily workflow—or fast-track a dedicated
                launch for your organization.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openPilotModal("City OS", "Ready for Pilot")}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-sm sm:text-base font-semibold transition-colors shadow-sm"
                >
                  <span>Apply for a Founding Pilot</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#222222] bg-white hover:bg-[#F7F7F7] text-[#222222] text-sm sm:text-base font-semibold transition-colors"
                >
                  Browse 5 Shipped Products
                </Link>
              </div>
            </div>

            {/* 4-Stage Roadmap Guide */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stageDefinitions.map((def) => (
                <div
                  key={def.stage}
                  className="rounded-2xl bg-white border border-[#EBEBEB] p-5 space-y-2.5"
                >
                  <span
                    className={cn(
                      "inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold border",
                      def.badgeClass
                    )}
                  >
                    {def.stage}
                  </span>
                  <p className="text-xs sm:text-sm text-[#6A6A6A] leading-relaxed">
                    {def.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Filters & Detailed Pipeline Cards */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#EBEBEB]">
              {/* Stage Filter */}
              <div
                className="inline-flex flex-wrap rounded-full bg-[#F7F7F7] border border-[#DDDDDD] p-1 self-start"
                role="group"
                aria-label="Filter pipeline products by maturity stage"
              >
                {(
                  [
                    { id: "all", label: "All Ventures (7)" },
                    { id: "pilot-ready", label: "Pilot Ready & Seeking (2)" },
                    { id: "in-pipeline", label: "In Pipeline (4)" },
                    { id: "concept", label: "Concept Stage (1)" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={stageGroup === tab.id}
                    onClick={() => setStageGroup(tab.id)}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap",
                      stageGroup === tab.id
                        ? "bg-[#222222] text-white"
                        : "text-[#6A6A6A] hover:text-[#222222]"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Sector Filter */}
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Filter pipeline products by sector"
              >
                {(
                  [
                    { id: "all", label: "All Sectors" },
                    { id: "Community & Civic", label: "Civic & Community" },
                    { id: "Commerce & Mobility", label: "Commerce & Mobility" },
                    { id: "Health & Finance", label: "Health & Finance" },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={sectorFilter === s.id}
                    onClick={() => setSectorFilter(s.id)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors",
                      sectorFilter === s.id
                        ? "bg-[#222222] text-white border-[#222222]"
                        : "bg-white text-[#222222] border-[#DDDDDD] hover:border-[#222222]"
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#EBEBEB] bg-[#F7F7F7] p-10 text-center space-y-3">
                <p className="text-base font-semibold text-[#222222]">
                  No pipeline products match both filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStageGroup("all");
                    setSectorFilter("all");
                  }}
                  className="px-5 py-2 rounded-full bg-[#222222] text-white text-xs font-semibold"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {filteredProducts.map((item) => {
                  const whatsappHref = buildWhatsAppUrl(
                    `Hi PanVita Labs, I'd like details about piloting ${item.name} (${item.stage}).`
                  );

                  return (
                    <article
                      key={item.id}
                      id={item.id}
                      className="scroll-mt-28 rounded-3xl border border-[#EBEBEB] bg-white p-6 sm:p-8 shadow-airbnb-soft hover:border-[#DDDDDD] transition-all"
                    >
                      {/* Top Header Bar */}
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-[#EBEBEB]">
                        <div className="space-y-2 max-w-3xl">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={cn(
                                "px-3 py-1 rounded-full text-xs font-semibold border",
                                getStageBadgeStyle(item.stage)
                              )}
                            >
                              {item.stage}
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F7F7] border border-[#EBEBEB] text-xs font-medium text-[#222222]">
                              <Calendar className="w-3.5 h-3.5 text-[#E03E52]" aria-hidden="true" />
                              {item.rolloutWindow}
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#6A6A6A]">
                              {item.sector}
                            </span>
                          </div>

                          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#222222]">
                            {item.name}
                          </h2>
                          <p className="text-sm sm:text-base font-medium text-[#222222]">
                            {item.tagline}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => openPilotModal(item.name, item.stage)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
                          >
                            <span>Join Pilot / Co-Build</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>

                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#DDDDDD] hover:border-[#222222] text-xs sm:text-sm font-semibold text-[#222222] transition-colors"
                          >
                            <MessageCircle className="w-4 h-4 text-[#008A05]" aria-hidden="true" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </div>

                      {/* Body Grid */}
                      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Column: Overview + Modules + Integrations */}
                        <div className="lg:col-span-7 space-y-6">
                          {item.previewImage && (
                            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#EBEBEB] bg-[#F7F7F7]">
                              <Image
                                src={item.previewImage}
                                alt={`${item.name} showcase preview`}
                                fill
                                loading="lazy"
                                decoding="async"
                                placeholder={showcaseBlurMap[item.previewImage] ? "blur" : "empty"}
                                blurDataURL={showcaseBlurMap[item.previewImage]}
                                sizes="(max-width: 1024px) 100vw, 55vw"
                                className="object-cover"
                              />
                            </div>
                          )}

                          <p className="text-sm sm:text-base text-[#6A6A6A] leading-relaxed">
                            {item.summary}
                          </p>

                          <div className="rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] p-5 space-y-1.5">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                              Problem It Eliminates
                            </div>
                            <p className="text-sm text-[#6A6A6A] leading-relaxed">
                              {item.problemSolved}
                            </p>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#222222]">
                              <Layers className="w-4 h-4 text-[#E03E52]" aria-hidden="true" />
                              <span>Included Day-1 Pilot Modules</span>
                            </div>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {item.modulesIncluded.map((mod) => (
                                <li
                                  key={mod}
                                  className="rounded-xl bg-[#F7F7F7]/70 border border-[#EBEBEB] p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-[#222222]"
                                >
                                  <CheckCircle2
                                    className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{mod}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="text-xs font-semibold text-[#6A6A6A] mr-1">
                              Integrations:
                            </span>
                            {item.integrations.map((intItem) => (
                              <span
                                key={intItem}
                                className="px-3 py-1 rounded-full bg-[#F7F7F7] border border-[#EBEBEB] text-xs font-medium text-[#222222]"
                              >
                                {intItem}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Right Column: Ideal Partner + Founding Partner Perks */}
                        <div className="lg:col-span-5 space-y-5">
                          <div className="rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] p-5 space-y-3">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#222222]">
                              <Users className="w-4 h-4 text-[#E03E52]" aria-hidden="true" />
                              <span>Target Buyer &amp; Ideal Pilot Partner</span>
                            </div>
                            <div className="text-sm font-bold text-[#222222]">
                              {item.targetBuyer}
                            </div>
                            <p className="text-xs sm:text-sm text-[#6A6A6A] leading-relaxed">
                              {item.idealPilotPartner}
                            </p>
                          </div>

                          <div className="rounded-2xl bg-white border border-[#EBEBEB] p-5 space-y-3">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#222222]">
                              <Sparkles className="w-4 h-4 text-[#008A05]" aria-hidden="true" />
                              <span>What Founding Pilot Partners Get</span>
                            </div>
                            <ul className="space-y-2.5">
                              {item.pilotBenefits.map((benefit) => (
                                <li
                                  key={benefit}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#222222]"
                                >
                                  <CheckCircle2
                                    className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Bottom Custom Venture CTA */}
            <section className="mt-16 rounded-3xl bg-[#222222] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#E03E52]">
                  Accelerate a Venture or Build From Scratch
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Want one of these customized—or building something completely different?
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  We work directly with founding partners to fast-track any pipeline platform around
                  your operations, and deliver custom SaaS, mobile apps, and AI agents through
                  focused 2-week prototype sprints.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    openPilotModal(
                      "Custom Software / New Venture Partnership",
                      "Custom Build",
                      "We want to fast-track a pipeline venture or scope a custom build."
                    )
                  }
                  className="px-6 py-3 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors"
                >
                  Scope a Co-Build
                </button>
                <Link
                  href="/services"
                  className="px-6 py-3 rounded-full bg-white text-[#222222] hover:bg-[#F7F7F7] text-sm font-semibold transition-colors"
                >
                  View Custom Services
                </Link>
              </div>
            </section>
          </div>
        </section>
      </main>

      <Footer
        onOpenEnquiryModal={() =>
          openPilotModal(
            "Custom Software / New Venture Partnership",
            "Custom Build",
            "Interested in piloting a pipeline product or starting a custom project."
          )
        }
      />

      <PartnerModal
        key={modalKey}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTrack="pipeline"
        defaultInterest={selectedInterest}
        defaultMessage={modalMessage}
      />
    </div>
  );
}
