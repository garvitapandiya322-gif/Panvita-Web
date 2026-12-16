"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Layers, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  flagshipProducts,
  pipelineProducts,
  type ProductCategory,
} from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface PipelineGridProps {
  onEnquirePipeline: (productName: string) => void;
  onInspectShipped: (
    id: "slatepulse-erp" | "samaaj-connect" | "evdekho" | "dineflow" | "docuchat"
  ) => void;
}

type StageFilter = "pipeline" | "all-12" | "shipped";
type SectorFilter = "all" | ProductCategory;

function CategoryIcon({ category }: { category: ProductCategory }) {
  if (category === "Community & Civic") {
    return <Building2 className="w-4 h-4 text-[#222222]" aria-hidden="true" />;
  }
  if (category === "Health & Finance") {
    return <ShieldCheck className="w-4 h-4 text-[#222222]" aria-hidden="true" />;
  }
  return <Zap className="w-4 h-4 text-[#222222]" aria-hidden="true" />;
}

export function PipelineGrid({
  onEnquirePipeline,
  onInspectShipped,
}: PipelineGridProps) {
  const [stageFilter, setStageFilter] = useState<StageFilter>("pipeline");
  const [sectorFilter, setSectorFilter] = useState<SectorFilter>("all");

  const combinedItems = [
    ...flagshipProducts.map((p) => ({
      id: p.id,
      name: p.name,
      sector: p.category,
      category: p.category,
      stage: p.stage,
      isShipped: true as const,
      summary: p.summary,
      capabilities: p.deliverables.slice(0, 3),
      targetBuyer: p.metricsLabel,
    })),
    ...pipelineProducts.map((p) => ({
      id: p.id,
      name: p.name,
      sector: p.sector,
      category: p.category,
      stage: p.stage,
      isShipped: false as const,
      summary: p.summary,
      capabilities: p.coreCapabilities,
      targetBuyer: p.targetBuyer,
    })),
  ];

  const filteredItems = combinedItems.filter((item) => {
    const matchesStage =
      stageFilter === "all-12"
        ? true
        : stageFilter === "shipped"
        ? item.isShipped
        : !item.isShipped;
    const matchesSector = sectorFilter === "all" || item.category === sectorFilter;
    return matchesStage && matchesSector;
  });

  const sectors: { id: SectorFilter; label: string }[] = [
    { id: "all", label: "All Sectors" },
    { id: "Education", label: "Education" },
    { id: "Community & Civic", label: "Civic & Community" },
    { id: "Commerce & Mobility", label: "Commerce & Mobility" },
    { id: "Health & Finance", label: "Health & Finance" },
    { id: "AI & Productivity", label: "AI & Productivity" },
  ];

  return (
    <section
      id="pipeline"
      className="scroll-mt-24 py-20 sm:py-24 bg-[#F7F7F7] border-t border-[#EBEBEB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DDDDDD]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E03E52]">
              12-Product Studio Catalog &amp; Pipeline
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222222] mt-1">
              Upcoming products in pipeline &amp; pilot stage
            </h2>
            <p className="text-base text-[#6A6A6A] mt-2 leading-relaxed">
              Alongside our 5 shipped platforms, 7 specialized products are actively moving from
              design to early customer pilots—open for early access and co-building partners.
            </p>
            <div className="pt-3">
              <Link
                href="/pipeline"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E03E52] hover:text-[#C83246] underline underline-offset-4"
              >
                <span>Open full pipeline roadmap &amp; pilot specs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div
            className="inline-flex rounded-full bg-white border border-[#DDDDDD] p-1 self-start lg:self-auto"
            role="group"
            aria-label="Filter catalog by launch stage"
          >
            {(
              [
                { id: "pipeline", label: "In Pipeline (7)" },
                { id: "all-12", label: "Full Catalog (12)" },
                { id: "shipped", label: "Shipped (5)" },
              ] as const
            ).map((tab) => {
              const isSelected = stageFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setStageFilter(tab.id)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap",
                    isSelected
                      ? "bg-[#222222] text-white"
                      : "text-[#6A6A6A] hover:text-[#222222]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          className="mt-6 flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="Filter catalog by industry sector"
        >
          {sectors.map((s) => {
            const isSelected = sectorFilter === s.id;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSectorFilter(s.id)}
                className={cn(
                  "flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap",
                  isSelected
                    ? "bg-[#222222] text-white border-[#222222]"
                    : "bg-white text-[#222222] border-[#DDDDDD] hover:border-[#222222]"
                )}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={Math.min(idx * 50, 200)}>
              <article className="h-full rounded-2xl bg-white border border-[#EBEBEB] p-6 flex flex-col justify-between gap-5 hover:border-[#DDDDDD] hover:shadow-airbnb-soft transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-xl bg-[#F7F7F7] border border-[#EBEBEB] flex items-center justify-center">
                      {item.isShipped ? (
                        <Layers className="w-4 h-4 text-[#E03E52]" aria-hidden="true" />
                      ) : (
                        <CategoryIcon category={item.category} />
                      )}
                    </div>

                    <span
                      className={cn(
                        "px-2.5 py-1 rounded-full text-[11px] font-semibold border",
                        item.isShipped
                          ? "bg-[#008A05]/10 border-[#008A05]/20 text-[#008A05]"
                          : "bg-[#F7F7F7] border-[#EBEBEB] text-[#222222]"
                      )}
                    >
                      {item.stage}
                    </span>
                  </div>

                  <div>
                    <div className="text-[11px] font-semibold text-[#E03E52] uppercase tracking-wider">
                      {item.sector}
                    </div>
                    <h3 className="text-lg font-bold text-[#222222] mt-0.5">{item.name}</h3>
                  </div>

                  <p className="text-sm text-[#6A6A6A] leading-relaxed">{item.summary}</p>

                  <ul className="space-y-1.5 pt-1">
                    {item.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-xs text-[#222222]">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#008A05] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#EBEBEB] flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#6A6A6A] truncate">
                    {item.targetBuyer}
                  </span>

                  {item.isShipped ? (
                    <a
                      href="#product-deep-dive"
                      onClick={() =>
                        onInspectShipped(
                          item.id as
                            | "slatepulse-erp"
                            | "samaaj-connect"
                            | "evdekho"
                            | "dineflow"
                            | "docuchat"
                        )
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#222222] hover:text-[#E03E52] whitespace-nowrap"
                    >
                      <span>Inspect</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 shrink-0">
                      <Link
                        href={`/pipeline#${item.id}`}
                        className="text-xs font-semibold text-[#222222] hover:text-[#E03E52] underline underline-offset-4 whitespace-nowrap"
                      >
                        Full specs
                      </Link>
                      <button
                        type="button"
                        onClick={() => onEnquirePipeline(`${item.name} (${item.stage})`)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#E03E52] hover:text-[#C83246] whitespace-nowrap"
                      >
                        <span>Join Pilot</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
