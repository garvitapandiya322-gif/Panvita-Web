"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import { showcaseBlurMap } from "@/data/showcase-blur";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function CaseStudiesSection() {
  return (
    <section
      id="case-studies"
      className="scroll-mt-24 py-20 sm:py-24 bg-white border-t border-[#EBEBEB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#EBEBEB]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E03E52]">Case Studies</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222222] mt-1">
              Real-world results across industries
            </h2>
            <p className="text-base text-[#6A6A6A] mt-2 leading-relaxed">
              Read how our platforms solve everyday bottlenecks for schools, communities, vehicle
              buyers, restaurants, and teams.
            </p>
          </div>

          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#222222] text-sm font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors self-start md:self-auto"
          >
            <span>Browse all case studies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {caseStudies.map((cs, idx) => (
            <Reveal key={cs.slug} delayMs={Math.min(idx * 60, 220)}>
              <article className="group h-full rounded-2xl border border-[#EBEBEB] bg-white overflow-hidden hover:border-[#DDDDDD] hover:shadow-airbnb-soft transition-all flex flex-col justify-between">
                <div>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="block relative aspect-[16/9] bg-[#F7F7F7] overflow-hidden"
                  >
                    <Image
                      src={cs.heroImage}
                      alt={cs.heroImageAlt}
                      fill
                      loading="lazy"
                      decoding="async"
                      placeholder={showcaseBlurMap[cs.heroImage] ? "blur" : "empty"}
                      blurDataURL={showcaseBlurMap[cs.heroImage]}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#008A05]">{cs.headlineMetric}</span>
                      <span className="text-[#6A6A6A]">{cs.industry}</span>
                    </div>

                    <h3 className="text-base font-bold text-[#222222] leading-snug">
                      <Link
                        href={`/case-studies/${cs.slug}`}
                        className="hover:text-[#E03E52] transition-colors"
                      >
                        {cs.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#6A6A6A] leading-relaxed">{cs.summary}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#EBEBEB] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#6A6A6A]">{cs.productName}</span>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#E03E52] hover:text-[#C83246]"
                  >
                    <span>Read case study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
