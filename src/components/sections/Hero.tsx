"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  heroCarouselSlides,
  type FlagshipProduct,
} from "@/data/portfolio";
import { ProductCarousel } from "@/components/ui/ProductCarousel";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface HeroProps {
  onSelectProduct?: (id: FlagshipProduct["id"]) => void;
  onStartProject?: () => void;
}

const slideToProductId: (FlagshipProduct["id"] | null)[] = [
  "slatepulse-erp",
  "slatepulse-erp",
  "slatepulse-erp",
  "evdekho",
  "dineflow",
];

export function Hero({ onSelectProduct, onStartProject }: HeroProps) {
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const currentSlide = heroCarouselSlides[heroSlideIdx] ?? heroCarouselSlides[0];
  const linkedProductId = slideToProductId[heroSlideIdx] ?? "slatepulse-erp";

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 bg-gradient-to-b from-white via-[#FFFDFD] to-[#F7F7F7]/60 border-b border-[#EBEBEB] overflow-hidden">
      {/* Subtle sunlit accent wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[520px] bg-[radial-gradient(ellipse_at_top_right,rgba(224,62,82,0.09),transparent_65%)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <Reveal className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EBEBEB] shadow-airbnb-soft text-xs font-semibold text-[#222222]">
              <span className="w-2 h-2 rounded-full bg-[#008A05]" aria-hidden="true" />
              <span>Panvita Labs · Ready-to-Use Software &amp; Custom Builds</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.08] text-[#222222] text-balance">
              Software your teams and customers actually enjoy using.
            </h1>

            <p className="text-base sm:text-lg text-[#6A6A6A] leading-relaxed max-w-xl">
              We build ready-to-deploy platforms for schools, communities, and growing
              businesses—led by{" "}
              <span className="font-semibold text-[#222222]">SlatePulse School ERP</span>,{" "}
              <span className="font-semibold text-[#222222]">Samaaj Connect</span>, and{" "}
              <span className="font-semibold text-[#222222]">EVdekho</span>—and partner with
              organizations to build custom web, AI, and mobile products.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-sm sm:text-base font-semibold transition-all hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E03E52]"
              >
                <span>Explore 12 Products &amp; Pipeline</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#222222] bg-white hover:bg-[#F7F7F7] text-[#222222] text-sm sm:text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#222222]"
              >
                Book a Demo or Custom Build
              </button>
            </div>

            {/* Clear Business Proof Metrics */}
            <div className="pt-8 border-t border-[#EBEBEB] grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <div className="text-2xl font-bold tracking-tight text-[#222222]">12</div>
                <div className="text-xs text-[#6A6A6A] mt-0.5">Products &amp; Pipeline</div>
              </div>
              <div>
                <div className="text-2xl font-bold tracking-tight text-[#222222]">5 Live</div>
                <div className="text-xs text-[#6A6A6A] mt-0.5">Shipped Platforms</div>
              </div>
              <div>
                <div className="text-2xl font-bold tracking-tight text-[#222222]">1-Day</div>
                <div className="text-xs text-[#6A6A6A] mt-0.5">Excel Setup &amp; Launch</div>
              </div>
              <div>
                <div className="text-2xl font-bold tracking-tight text-[#222222]">Zero App</div>
                <div className="text-xs text-[#6A6A6A] mt-0.5">WhatsApp Customer Links</div>
              </div>
            </div>
          </Reveal>

          {/* Right Hero Showcase Carousel */}
          <Reveal delayMs={120} className="lg:col-span-6">
            <div className="rounded-3xl border border-[#DDDDDD] bg-white p-3.5 sm:p-4 shadow-airbnb-card space-y-3.5">
              <ProductCarousel
                ariaLabel="Featured Panvita Labs software showcase"
                slides={heroCarouselSlides}
                aspectClass="aspect-[16/10]"
                priorityFirst
                sizes="(max-width: 1024px) 100vw, 50vw"
                autoPlayMs={5500}
                onSlideChange={setHeroSlideIdx}
              />

              {/* Active Slide Summary Bar */}
              <div className="px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#008A05]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{currentSlide.badge ?? "Panvita Labs Showcase"}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#222222]">
                    {currentSlide.caption}
                  </p>
                </div>

                <a
                  href="#product-deep-dive"
                  onClick={() => onSelectProduct?.(linkedProductId)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E03E52] hover:text-[#C83246] whitespace-nowrap shrink-0"
                >
                  <span>Inspect product</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
