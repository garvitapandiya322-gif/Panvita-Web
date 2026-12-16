import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { deliveryServices } from "@/data/portfolio";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { buildWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Custom Software, AI Workflows & ERP Development Services",
  description:
    "Hire the studio behind SlatePulse and Samaaj Connect. We deliver custom multi-tenant ERPs, AI document/voice workflows, Tally-integrated billing, WhatsApp portals, and mobile apps.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-[#EBEBEB]">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#E03E52]">
                Custom Product Engineering &amp; Delivery
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#222222] leading-[1.08]">
                We build our own software—and build yours with the same playbook.
              </h1>
              <p className="text-base sm:text-lg text-[#6A6A6A] leading-relaxed">
                Every custom engagement inherits the same role security, offline reliability,
                WhatsApp automation, and clean accounting foundations proven across our shipped
                products—and we integrate AI quietly or build dedicated AI agents whenever your
                workflow actually benefits from them.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/#enquire"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors"
                >
                  <span>Book a 2-Week Prototype Sprint</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    "Hi PanVita Labs, I'd like to discuss a custom software project."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#222222] bg-white hover:bg-[#F7F7F7] text-[#222222] text-sm font-semibold transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#F7F7F7] border border-[#EBEBEB] p-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#E03E52]">
                Low-Risk Engagement Offer
              </div>
              <h2 className="text-xl font-bold text-[#222222]">
                Start with a 2-Week Prototype Sprint
              </h2>
              <p className="text-sm text-[#6A6A6A] leading-relaxed">
                Don&apos;t sign a blind 4-month contract on call #1. Validate your idea with
                working screens, database models, and real user flows in 14 days—with full
                credit toward your production build.
              </p>
              <ul className="space-y-2 text-xs font-medium text-[#222222]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#008A05]" />
                  <span>Full code ownership &amp; clean documentation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#008A05]" />
                  <span>Weekly live preview links to test on your phone</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Pragmatic AI & Custom Agents Stance */}
          <div className="rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-3xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#E03E52]">
                Pragmatic AI &amp; Custom Agents
              </div>
              <h2 className="text-xl font-bold text-[#222222]">
                Quiet AI integration when you want zero hassle—or your own custom AI agent built to order.
              </h2>
              <p className="text-sm text-[#6A6A6A] leading-relaxed">
                We are not an AI-boasting agency. We use AI and background agents carefully inside
                your systems so your staff never has to worry about managing prompts or tech—and
                when you explicitly want your own dedicated AI agent with strict rules and audit
                logs, we build it end-to-end.
              </p>
            </div>
            <Link
              href="/#enquire"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#222222] hover:bg-[#333333] text-white text-sm font-semibold transition-colors shrink-0"
            >
              <span>Request Custom AI Agent</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliveryServices.map((service) => (
              <article
                key={service.id}
                className="rounded-2xl border border-[#EBEBEB] bg-white p-6 flex flex-col justify-between gap-6 hover:border-[#DDDDDD] hover:shadow-airbnb-soft transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#6A6A6A]">{service.subtitle}</span>
                    <span className="text-[11px] font-semibold bg-[#F7F7F7] px-2.5 py-1 rounded-full text-[#222222]">
                      {service.timeline}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[#222222]">{service.title}</h2>
                  <p className="text-sm text-[#6A6A6A] leading-relaxed">{service.description}</p>

                  <ul className="space-y-1.5 pt-1">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#222222]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#008A05] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#EBEBEB] flex items-center justify-between">
                  <span className="text-[11px] text-[#6A6A6A]">{service.proofProject}</span>
                  <Link
                    href="/#enquire"
                    className="text-xs font-semibold text-[#E03E52] hover:text-[#C83246]"
                  >
                    Scope Build →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
