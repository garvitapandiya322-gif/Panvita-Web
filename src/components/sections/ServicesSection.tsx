"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Globe,
  Landmark,
  Layers,
  MessageSquare,
  Smartphone,
} from "lucide-react";
import { deliveryServices } from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

const serviceIcons: Record<string, React.ElementType> = {
  "multi-tenant-erp": Layers,
  "applied-ai-voice": Cpu,
  "custom-ai-agents": Bot,
  "fintech-tally": Landmark,
  "offline-mobile": Smartphone,
  "whatsapp-portals": MessageSquare,
  "seo-marketplaces": Globe,
};

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-24 bg-[#F7F7F7] border-t border-[#EBEBEB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DDDDDD]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E03E52]">
              We Can Build Anything You Need
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222222] mt-1">
              Custom software, mobile apps &amp; AI systems built to order
            </h2>
            <p className="text-base text-[#6A6A6A] mt-2 leading-relaxed">
              Need an enterprise ERP, customer portal, quiet AI integration inside your workflows, a
              dedicated AI agent, or a mobile app? Work directly with the engineering studio behind
              our 12-product catalog.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#DDDDDD] text-sm font-semibold text-[#222222] hover:border-[#222222] transition-colors"
            >
              <span>Explore 2-Week Sprint</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#enquire"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#222222] text-sm font-semibold text-[#222222] hover:bg-[#EBEBEB] transition-colors"
            >
              <span>Discuss a custom project</span>
            </a>
          </div>
        </Reveal>

        {/* Pragmatic AI & Custom Agents Stance Banner */}
        <Reveal className="mt-8 rounded-2xl bg-white border border-[#EBEBEB] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E03E52]">
              <Bot className="w-4 h-4" aria-hidden="true" />
              <span>Our Approach to AI &amp; Custom Agents</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#222222]">
              No AI boasting—just quiet system integration, plus custom AI agents when you want one.
            </h3>
            <p className="text-sm text-[#6A6A6A] leading-relaxed">
              We don&apos;t force buzzwords onto simple workflows. We weave AI and agents silently
              into your existing software so daily work runs smoothly without you having to worry
              about it. And if your team wants its own dedicated AI agent built from scratch, our
              engineers are specialists in delivering it safely.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onEnquireService("Custom Service: Custom AI Agents Built for Your Business")}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#222222] hover:bg-[#333333] text-white text-xs sm:text-sm font-semibold transition-colors shrink-0"
          >
            <span>Enquire About AI Agents</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deliveryServices.map((service, idx) => {
            const Icon = serviceIcons[service.id] ?? Layers;
            return (
              <Reveal key={service.id} delayMs={Math.min(idx * 60, 220)}>
                <article className="h-full rounded-2xl border border-[#EBEBEB] bg-white p-6 flex flex-col justify-between gap-6 hover:border-[#DDDDDD] hover:shadow-airbnb-soft transition-all">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] border border-[#EBEBEB] flex items-center justify-center text-[#222222]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-semibold text-[#6A6A6A] bg-[#F7F7F7] px-2.5 py-1 rounded-full">
                        {service.timeline}
                      </span>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-[#6A6A6A]">
                        {service.subtitle}
                      </div>
                      <h3 className="text-lg font-bold text-[#222222] mt-0.5 leading-snug">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#6A6A6A] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#222222]"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#008A05] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#EBEBEB] flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium text-[#6A6A6A] truncate">
                      {service.proofProject}
                    </span>
                    <button
                      type="button"
                      onClick={() => onEnquireService(`Custom Service: ${service.title}`)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#E03E52] hover:text-[#C83246] whitespace-nowrap"
                    >
                      <span>Scope build</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
