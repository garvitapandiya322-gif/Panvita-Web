import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies";
import { ProductCarousel } from "@/components/ui/ProductCarousel";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: cs.seoTitle,
    description: cs.seoDescription,
    keywords: cs.keywords,
    alternates: {
      canonical: `/case-studies/${cs.slug}`,
    },
    openGraph: {
      title: `${cs.seoTitle} | Panvita Labs`,
      description: cs.seoDescription,
      url: `https://panvitalabs.com/case-studies/${cs.slug}`,
      type: "article",
      publishedTime: cs.publishedDate,
      images: [
        {
          url: cs.heroImage,
          alt: cs.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cs.seoTitle,
      description: cs.seoDescription,
      images: [cs.heroImage],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const relatedStudies = caseStudies.filter((item) => item.slug !== cs.slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cs.title,
    description: cs.seoDescription,
    image: `https://panvitalabs.com${cs.heroImage}`,
    datePublished: cs.publishedDate,
    author: {
      "@type": "Organization",
      name: "Panvita Labs",
      url: "https://panvitalabs.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Panvita Labs",
      logo: {
        "@type": "ImageObject",
        url: "https://panvitalabs.com/icon.svg",
      },
    },
    mainEntityOfPage: `https://panvitalabs.com/case-studies/${cs.slug}`,
  };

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
      {
        "@type": "ListItem",
        position: 3,
        name: cs.productName,
        item: `https://panvitalabs.com/case-studies/${cs.slug}`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cs.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const carouselSlides = cs.galleryImages.map((img, i) => ({
    src: img.src,
    alt: img.alt,
    label: `${cs.productName} · View ${i + 1}`,
    caption: img.caption,
    badge: cs.industry,
  }));

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EBEBEB]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#222222] hover:text-[#E03E52] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Case Studies</span>
          </Link>

          <Link
            href="/#enquire"
            className="px-4 py-2 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            Book Demo / Enquire
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#6A6A6A] flex items-center gap-2">
          <Link href="/" className="hover:text-[#222222]">
            Home
          </Link>
          <span>/</span>
          <Link href="/case-studies" className="hover:text-[#222222]">
            Case Studies
          </Link>
          <span>/</span>
          <span className="text-[#222222] font-medium truncate">{cs.productName}</span>
        </nav>

        {/* Article Header */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#F7F7F7] border border-[#EBEBEB] font-semibold text-[#222222]">
              {cs.industry}
            </span>
            <span className="font-semibold text-[#008A05]">{cs.headlineMetric}</span>
            <span className="text-[#6A6A6A]">{cs.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#222222] leading-[1.12]">
            {cs.title}
          </h1>

          <p className="text-base sm:text-lg text-[#6A6A6A] leading-relaxed">{cs.summary}</p>
        </div>

        {/* Visual Carousel */}
        <ProductCarousel
          ariaLabel={`${cs.productName} visual showcase`}
          slides={carouselSlides}
          aspectClass="aspect-[16/9]"
          priorityFirst
          sizes="(max-width: 1024px) 100vw, 960px"
        />

        {/* Outcomes Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cs.outcomes.map((o) => (
            <div
              key={o.label}
              className="rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] p-5 space-y-1.5"
            >
              <div className="text-xs font-semibold text-[#6A6A6A]">{o.label}</div>
              <div className="text-xl font-bold text-[#222222]">{o.value}</div>
              <p className="text-xs text-[#6A6A6A] leading-relaxed">{o.detail}</p>
            </div>
          ))}
        </section>

        {/* Challenge & Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#EBEBEB]">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#222222]">The Challenge</h2>
            <p className="text-sm sm:text-base text-[#6A6A6A] leading-relaxed">{cs.challenge}</p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#222222]">Our Solution</h2>
            <p className="text-sm sm:text-base text-[#6A6A6A] leading-relaxed">{cs.solution}</p>
          </div>
        </section>

        {/* Deliverables */}
        <section className="rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#222222]">What Was Delivered</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cs.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#222222]">
                <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQs */}
        <section className="space-y-4 pt-6 border-t border-[#EBEBEB]">
          <h2 className="text-xl font-bold text-[#222222]">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {cs.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-[#EBEBEB] bg-white p-5 space-y-1.5"
              >
                <h3 className="text-base font-bold text-[#222222]">{faq.question}</h3>
                <p className="text-sm text-[#6A6A6A] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="rounded-3xl bg-[#222222] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#E03E52]">
              Ready to Deploy or Customize
            </div>
            <h2 className="text-2xl font-bold">
              Interested in {cs.productName} or a similar custom build?
            </h2>
            <p className="text-sm text-white/80">
              Schedule a 10-minute walkthrough or share your project requirements with our team.
            </p>
          </div>
          <Link
            href="/#enquire"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors shrink-0"
          >
            <span>Enquire About {cs.productName}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* Related Case Studies */}
        <section className="space-y-6 pt-6 border-t border-[#EBEBEB]">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#222222]">More Case Studies</h2>
            <Link
              href="/case-studies"
              className="text-sm font-semibold text-[#E03E52] hover:text-[#C83246]"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedStudies.map((rel) => (
              <Link
                key={rel.slug}
                href={`/case-studies/${rel.slug}`}
                className="rounded-2xl border border-[#EBEBEB] p-5 hover:border-[#DDDDDD] hover:shadow-airbnb-soft transition-all space-y-2"
              >
                <div className="text-xs font-semibold text-[#008A05]">{rel.industry}</div>
                <div className="text-base font-bold text-[#222222] leading-snug">{rel.title}</div>
                <div className="text-xs font-semibold text-[#E03E52] inline-flex items-center gap-1 pt-1">
                  <span>Read case study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
