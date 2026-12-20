import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import { showcaseBlurMap } from "@/data/showcase-blur";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";

export const metadata: Metadata = {
  title: "Case Studies — Real Software Implementations Across India",
  description:
    "Explore detailed case studies from PanVita Labs: K-12 School ERP with Tally integration, multi-generational community apps, EV comparison portals, QR restaurant menus, and AI document tools.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Case Studies | PanVita Labs",
    description:
      "How PanVita Labs designs and delivers production ERPs, community platforms, marketplaces, and AI tools.",
    url: "https://panvitalabs.com/case-studies",
    type: "website",
  },
};

export default function CaseStudiesIndexPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://panvitalabs.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: "https://panvitalabs.com/case-studies",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pb-20 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-[#E03E52]">Case Studies &amp; Outcomes</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#222222]">
            How our products solve real operational problems
          </h1>
          <p className="text-base sm:text-lg text-[#6A6A6A] leading-relaxed">
            In-depth breakdowns of the challenges, workflows, and business results behind our
            shipped platforms across education, communities, mobility, hospitality, and AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {caseStudies.map((cs, idx) => (
            <article
              key={cs.slug}
              className="group rounded-3xl border border-[#EBEBEB] bg-white overflow-hidden hover:border-[#DDDDDD] hover:shadow-airbnb-card transition-all flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="block relative aspect-[16/9] bg-[#F7F7F7] overflow-hidden"
                >
                  <Image
                    src={cs.heroImage}
                    alt={cs.heroImageAlt}
                    fill
                    priority={idx < 2}
                    decoding={idx < 2 ? "sync" : "async"}
                    placeholder={showcaseBlurMap[cs.heroImage] ? "blur" : "empty"}
                    blurDataURL={showcaseBlurMap[cs.heroImage]}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6A6A6A]">
                    <span className="font-semibold text-[#008A05]">{cs.headlineMetric}</span>
                    <span>{cs.industry} · {cs.readTime}</span>
                  </div>

                  <h2 className="text-xl font-bold text-[#222222] leading-snug">
                    <Link
                      href={`/case-studies/${cs.slug}`}
                      className="hover:text-[#E03E52] transition-colors"
                    >
                      {cs.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-[#6A6A6A] leading-relaxed">{cs.summary}</p>

                  <ul className="pt-2 space-y-1.5">
                    {cs.outcomes.slice(0, 2).map((o) => (
                      <li key={o.label} className="flex items-start gap-2 text-xs text-[#222222]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#008A05] shrink-0 mt-0.5" />
                        <span>
                          <strong>{o.value}:</strong> {o.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#EBEBEB] flex items-center justify-between">
                <span className="text-xs font-medium text-[#6A6A6A]">{cs.productName}</span>
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E03E52] hover:text-[#C83246]"
                >
                  <span>Read case study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Banner */}
        <section className="rounded-3xl bg-[#F7F7F7] border border-[#EBEBEB] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-bold text-[#222222]">
              Want results like these for your organization?
            </h2>
            <p className="text-sm sm:text-base text-[#6A6A6A]">
              Book a live walkthrough of any shipped product or discuss a custom software build.
            </p>
          </div>
          <Link
            href="/#enquire"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors shrink-0"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
