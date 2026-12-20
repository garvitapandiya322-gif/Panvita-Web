"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  flagshipProducts,
  type FlagshipProduct,
  type ProductCategory,
} from "@/data/portfolio";
import { ProductCarousel } from "@/components/ui/ProductCarousel";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface PortfolioGridProps {
  selectedDeepDiveId: FlagshipProduct["id"];
  onSelectDeepDiveId: (id: FlagshipProduct["id"]) => void;
  onEnquireProduct: (productName: string) => void;
}

type ShippedFilter = "all" | ProductCategory;

const shippedFilters: { id: ShippedFilter; label: string }[] = [
  { id: "all", label: "All Shipped (5)" },
  { id: "Education", label: "Education" },
  { id: "Community & Civic", label: "Community" },
  { id: "Commerce & Mobility", label: "Commerce & Mobility" },
  { id: "AI & Productivity", label: "AI & Productivity" },
];

export function PortfolioGrid({
  selectedDeepDiveId,
  onSelectDeepDiveId,
  onEnquireProduct,
}: PortfolioGridProps) {
  const [filter, setFilter] = useState<ShippedFilter>("all");

  const visibleProducts =
    filter === "all"
      ? flagshipProducts
      : flagshipProducts.filter((p) => p.category === filter);

  const deepDiveProduct =
    flagshipProducts.find((p) => p.id === selectedDeepDiveId) ?? flagshipProducts[0];

  return (
    <section id="products" className="scroll-mt-24 py-20 sm:py-24 bg-white border-t border-[#EBEBEB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Shipped Products Header & Category Filter */}
        <Reveal className="space-y-6 pb-8 border-b border-[#EBEBEB]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E03E52]">
              And Here Are Our Shipped Products
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222222] mt-1">
              5 live platforms built, tested, and ready to explore
            </h2>
            <p className="text-base text-[#6A6A6A] mt-2 leading-relaxed">
              Every engagement builds on real production craft. Swipe through our shipped platforms
              across education, community apps, mobility portals, hospitality SaaS, and applied AI.
            </p>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter shipped products"
          >
            {shippedFilters.map((f) => {
              const isSelected = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "flex-none px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]",
                    isSelected
                      ? "bg-[#222222] text-white border-[#222222]"
                      : "bg-white text-[#222222] border-[#DDDDDD] hover:border-[#222222]"
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Shipped Product Cards Grid with Multi-Slide Carousels */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProducts.map((product, idx) => {
            const isSelected = selectedDeepDiveId === product.id;
            return (
              <Reveal key={product.id} delayMs={Math.min(idx * 70, 210)}>
                <article
                  className={cn(
                    "h-full rounded-3xl border bg-white p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between",
                    isSelected
                      ? "border-[#222222] shadow-airbnb-card"
                      : "border-[#EBEBEB] hover:border-[#DDDDDD] hover:shadow-airbnb-soft"
                  )}
                >
                  <div>
                    <div className="mb-4">
                      <ProductCarousel
                        ariaLabel={`${product.name} screenshots`}
                        slides={product.slides}
                        aspectClass="aspect-[16/9]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008A05]">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#008A05]"
                          aria-hidden="true"
                        />
                        {product.stage}
                      </span>
                      <span className="text-xs font-medium text-[#6A6A6A]">
                        {product.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#222222]">{product.name}</h3>
                    <p className="text-xs font-medium text-[#6A6A6A] mt-0.5">
                      {product.tagline}
                    </p>

                    <p className="text-sm text-[#6A6A6A] mt-2.5 leading-relaxed">
                      {product.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {product.deliverables.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-[#222222]"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#008A05] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EBEBEB] flex items-center justify-between gap-3">
                    <a
                      href="#product-deep-dive"
                      onClick={() => onSelectDeepDiveId(product.id)}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#222222] underline underline-offset-4 hover:text-[#E03E52] transition-colors"
                    >
                      <span>See full details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onEnquireProduct(product.name)}
                      className="px-4 py-2 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-xs font-semibold transition-colors"
                    >
                      Book Demo
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Balanced Product Deep-Dive (Equal Experience Across All 5 Products) */}
        <div
          id="product-deep-dive"
          className="scroll-mt-24 mt-20 pt-16 border-t border-[#EBEBEB]"
        >
          <span id="slatepulse-erp" className="scroll-mt-24 block" />

          <div className="space-y-5 pb-8 border-b border-[#EBEBEB]">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E03E52]">
                Product Walkthrough &amp; Explorer
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#222222] mt-1">
                Take a closer look at any shipped platform
              </h3>
            </div>

            <div
              className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
              role="group"
              aria-label="Select product to inspect"
            >
              {flagshipProducts.map((p) => {
                const isSelected = p.id === deepDiveProduct.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectDeepDiveId(p.id)}
                    className={cn(
                      "flex-none px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]",
                      isSelected
                        ? "bg-[#222222] text-white border-[#222222]"
                        : "bg-white text-[#222222] border-[#DDDDDD] hover:border-[#222222]"
                    )}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#008A05]">
                  <span className="w-2 h-2 rounded-full bg-[#008A05]" aria-hidden="true" />
                  <span>
                    {deepDiveProduct.stage} · {deepDiveProduct.metricsLabel}
                  </span>
                </div>

                <h4 className="text-3xl font-bold tracking-tight text-[#222222]">
                  {deepDiveProduct.name}
                </h4>
                <p className="text-base font-medium text-[#222222] leading-relaxed">
                  {deepDiveProduct.tagline}
                </p>

                <ProductCarousel
                  key={deepDiveProduct.id}
                  ariaLabel={`${deepDiveProduct.name} gallery`}
                  slides={deepDiveProduct.slides}
                  aspectClass="aspect-[16/9]"
                  showCaptionBarBelow
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />

                <p className="text-sm sm:text-base text-[#6A6A6A] leading-relaxed">
                  {deepDiveProduct.summary}
                </p>

                <div className="rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                    Why Teams Switch To {deepDiveProduct.name}
                  </div>
                  <p className="text-sm text-[#6A6A6A] mt-1 leading-relaxed">
                    {deepDiveProduct.problemSolved}
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-[#EBEBEB] space-y-8">
                <div className="space-y-4">
                  <h5 className="text-lg font-bold text-[#222222]">
                    Key benefits &amp; capabilities
                  </h5>
                  <ul className="space-y-2.5">
                    {deepDiveProduct.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#6A6A6A]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#EBEBEB]">
                  <h5 className="text-lg font-bold text-[#222222]">What&apos;s included</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {deepDiveProduct.deliverables.map((del) => (
                      <div
                        key={del}
                        className="rounded-xl bg-[#F7F7F7] border border-[#EBEBEB] p-4 text-sm font-semibold text-[#222222]"
                      >
                        {del}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sticky Deployment / Enquiry Card */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-[#DDDDDD] bg-white p-6 sm:p-7 shadow-airbnb-card space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xl font-bold text-[#222222]">
                      {deepDiveProduct.name}
                    </div>
                    <p className="text-xs sm:text-sm text-[#6A6A6A] mt-0.5">
                      {deepDiveProduct.metricsLabel}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F7F7F7] border border-[#EBEBEB] text-xs font-semibold text-[#008A05] shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#008A05]" aria-hidden="true" />
                    {deepDiveProduct.stage}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                    Included Modules
                  </div>
                  <ul className="space-y-2">
                    {deepDiveProduct.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-center gap-2 text-xs sm:text-sm text-[#222222]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onEnquireProduct(deepDiveProduct.name)}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#E03E52] hover:bg-[#C83246] text-white text-sm sm:text-base font-semibold transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E03E52]"
                  >
                    {deepDiveProduct.ctaLabel}
                  </button>

                  {deepDiveProduct.id === "slatepulse-erp" && (
                    <Link
                      href="/products/slatepulse-erp"
                      className="block w-full py-2.5 px-4 rounded-xl border border-[#DDDDDD] hover:border-[#222222] text-center text-xs font-semibold text-[#222222] transition-colors"
                    >
                      Explore All 14 Modules, Comparison &amp; ROI Calculator →
                    </Link>
                  )}

                  <p className="text-center text-xs text-[#6A6A6A]">
                    {deepDiveProduct.id === "slatepulse-erp"
                      ? "30-day free school pilot · 1-day Excel setup · Dedicated product page"
                      : "Live walkthrough · Ready to deploy or customize for your workflow"}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
