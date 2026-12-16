import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { flagshipProducts, pipelineProducts } from "@/data/portfolio";
import { ProductCarousel } from "@/components/ui/ProductCarousel";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";

export const metadata: Metadata = {
  title: "All 12 Products & Venture Pipeline",
  description:
    "Browse PanVita Labs' complete 12-product catalog: 5 live and shipped platforms (SlatePulse School ERP, Samaaj Connect, EVdekho, DineFlow Menu OS, DocuChat Studio) plus 7 upcoming Bharat products.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsDirectoryPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://panvitalabs.com" },
      { "@type": "ListItem", position: 2, name: "Products", item: "https://panvitalabs.com/products" },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#E03E52]">
              PanVita Labs Product Directory (12)
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#222222]">
              Ready-to-deploy platforms &amp; upcoming ventures
            </h1>
            <p className="text-base sm:text-lg text-[#6A6A6A] leading-relaxed">
              Explore our 5 shipped software products ready for live deployment, alongside 7
              upcoming vertical solutions open for early-access pilots and co-building.
            </p>
          </div>

          {/* 5 Shipped Products */}
          <section className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#EBEBEB]">
              <h2 className="text-2xl font-bold text-[#222222]">
                Shipped &amp; Commercial Platforms (5)
              </h2>
              <span className="text-xs font-semibold text-[#008A05]">Available Today</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {flagshipProducts.map((product) => (
                <article
                  key={product.id}
                  className="rounded-3xl border border-[#EBEBEB] bg-white p-5 flex flex-col justify-between gap-5 hover:border-[#DDDDDD] hover:shadow-airbnb-soft transition-all"
                >
                  <div className="space-y-4">
                    <ProductCarousel
                      ariaLabel={`${product.name} preview`}
                      slides={product.slides}
                      aspectClass="aspect-[16/10]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />

                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-[#008A05]">{product.stage}</span>
                        <span className="text-[#6A6A6A]">{product.category}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#222222]">{product.name}</h3>
                      <p className="text-xs text-[#6A6A6A] mt-0.5">{product.tagline}</p>
                      <p className="text-sm text-[#6A6A6A] mt-2.5 leading-relaxed">
                        {product.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EBEBEB] flex items-center justify-between gap-3">
                    {product.id === "slatepulse-erp" ? (
                      <Link
                        href="/products/slatepulse-erp"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#222222] underline underline-offset-4 hover:text-[#E03E52]"
                      >
                        <span>Full product page</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <Link
                        href="/#product-deep-dive"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#222222] underline underline-offset-4 hover:text-[#E03E52]"
                      >
                        <span>Inspect details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    <Link
                      href="/#enquire"
                      className="px-4 py-2 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-xs font-semibold transition-colors"
                    >
                      Book Demo
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 7 Pipeline Products */}
          <section className="space-y-8 pt-6 border-t border-[#EBEBEB]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#EBEBEB]">
              <h2 className="text-2xl font-bold text-[#222222]">
                Pipeline &amp; Pilot Ventures (7)
              </h2>
              <Link
                href="/pipeline"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#E03E52] hover:text-[#C83246]"
              >
                <span>Open Full Pipeline &amp; Pilot Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pipelineProducts.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#EBEBEB] bg-[#F7F7F7]/60 p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E03E52]">
                        {item.sector}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#EBEBEB] text-[11px] font-semibold text-[#222222]">
                        {item.stage}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#222222]">{item.name}</h3>
                    <p className="text-sm text-[#6A6A6A] leading-relaxed">{item.summary}</p>

                    <ul className="space-y-1.5 pt-1">
                      {item.coreCapabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2 text-xs text-[#222222]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#008A05] shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#EBEBEB] flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#6A6A6A] truncate">{item.targetBuyer}</span>
                    <Link
                      href={`/pipeline#${item.id}`}
                      className="text-xs font-semibold text-[#E03E52] hover:text-[#C83246] whitespace-nowrap"
                    >
                      Pilot Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
