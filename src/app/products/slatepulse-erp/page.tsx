import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { flagshipProducts } from "@/data/portfolio";
import { ProductCarousel } from "@/components/ui/ProductCarousel";
import { ComparisonMatrix } from "@/components/sections/ComparisonMatrix";
import { SlatePulseDetails } from "@/components/sections/SlatePulseDetails";
import { SchoolRoiCalculator } from "@/components/ui/SchoolRoiCalculator";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { buildWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "SlatePulse School ERP — Zero-App WhatsApp K-12 School OS & Tally Sync",
  description:
    "SlatePulse School ERP gives Indian K-12 schools 1-day Excel setup, 60-second substitute teacher cover, offline attendance, UPI fee collection, Tally Prime export, and zero-login WhatsApp parent links. Start a 30-day free pilot.",
  keywords: [
    "SlatePulse School ERP",
    "K-12 School ERP India",
    "School ERP with Tally Export",
    "WhatsApp School Management Software",
    "School Fee Management System India",
  ],
  alternates: {
    canonical: "/products/slatepulse-erp",
  },
  openGraph: {
    title: "SlatePulse School ERP | PanVita Labs",
    description:
      "Zero hardware. Zero curriculum lock-in. Zero parent app installs. Start a 30-day free school pilot with 1-day Excel onboarding.",
    url: "https://panvitalabs.com/products/slatepulse-erp",
    images: [{ url: "/images/showcase/slatepulse/01-cover.webp", alt: "SlatePulse School ERP Dashboard" }],
  },
};

export default function SlatePulseProductPage() {
  const slatepulse = flagshipProducts[0];

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SlatePulse School ERP",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web, PWA, Android, WhatsApp",
    description: slatepulse.summary,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      description: "30-Day Free School Pilot with 1-Day Excel Onboarding",
    },
    creator: {
      "@type": "Organization",
      name: "PanVita Labs",
      url: "https://panvitalabs.com",
    },
  };

  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Hero Split */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F7F7] border border-[#EBEBEB] text-xs font-semibold text-[#008A05]">
                <span className="w-2 h-2 rounded-full bg-[#008A05]" aria-hidden="true" />
                <span>30-Day Free Pilot · 1-Day Excel Onboarding</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#222222] leading-[1.08]">
                Zero hardware. Zero curriculum lock-in. Zero parent app installs.
              </h1>

              <p className="text-base sm:text-lg text-[#6A6A6A] leading-relaxed">
                {slatepulse.summary}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {slatepulse.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm font-medium text-[#222222]">
                    <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/#enquire"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-sm sm:text-base font-semibold transition-colors"
                >
                  <span>Start 30-Day Free Pilot</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={buildWhatsAppUrl(
                    "Hi PanVita Labs, I'd like to schedule a 10-minute demo of SlatePulse School ERP."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#222222] bg-white hover:bg-[#F7F7F7] text-[#222222] text-sm sm:text-base font-semibold transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#DDDDDD] bg-white p-4 shadow-airbnb-card">
                <ProductCarousel
                  ariaLabel="SlatePulse School ERP screenshots"
                  slides={slatepulse.slides}
                  aspectClass="aspect-[16/9]"
                  showCaptionBarBelow
                  priorityFirst
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </section>

          {/* Interactive Role Switcher & 14 Modules */}
          <section id="modules" className="scroll-mt-24 pt-12 border-t border-[#EBEBEB]">
            <SlatePulseDetails />
          </section>

          {/* Interactive ROI & Pilot Estimator */}
          <section id="estimator" className="scroll-mt-24">
            <SchoolRoiCalculator />
          </section>

          {/* Competitive Comparison Table */}
          <section id="compare" className="scroll-mt-24">
            <ComparisonMatrix />
          </section>

          {/* Bottom Link to Case Study */}
          <section className="rounded-3xl bg-[#222222] text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#E03E52]">
                See All 14 Modules &amp; Outcomes
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Explore the full SlatePulse School ERP case study
              </h2>
              <p className="text-sm text-white/80">
                Walk through the Principal, Teacher, Accountant, Clerk, and Parent workflows or
                launch your 30-day free pilot with your real Excel sheet.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/case-studies/slatepulse-k12-school-erp"
                className="px-6 py-3 rounded-full bg-white text-[#222222] hover:bg-[#F7F7F7] text-sm font-semibold transition-colors"
              >
                Read Case Study
              </Link>
              <Link
                href="/#slatepulse-erp"
                className="px-6 py-3 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors"
              >
                Explore 14 Modules
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
