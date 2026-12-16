import React from "react";

export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://panvitalabs.com/#organization",
    name: "PanVita Labs",
    alternateName: ["Panvita Labs", "PanVita AI Studio", "PanVita"],
    url: "https://panvitalabs.com",
    logo: "https://panvitalabs.com/icon.svg",
    description:
      "A product venture studio and custom software engineering partner building SlatePulse School ERP, Samaaj Connect, EVdekho, DineFlow Menu OS, DocuChat Studio, and regional Bharat platforms.",
    foundingDate: "2024",
    knowsAbout: [
      "Artificial Intelligence",
      "Venture Studio Model",
      "Multi-Tenant SaaS & PostgreSQL RLS",
      "Voice AI Pipelines",
      "Tally Prime XML Accounting",
      "Next.js and Serverless Architecture",
    ],
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    slogan: "Production Software Built to Deploy Today—or Tailored for Your Team",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://panvitalabs.com/#website",
    url: "https://panvitalabs.com",
    name: "PanVita Labs | Product Studio & Custom Software Delivery",
    description:
      "Official portal of PanVita Labs - building SlatePulse School ERP, Samaaj Connect, EVdekho, DineFlow Menu OS, DocuChat Studio, and custom SaaS/AI systems.",
    publisher: {
      "@id": "https://panvitalabs.com/#organization",
    },
    inLanguage: "en-IN",
  };

  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "PanVita Labs Shipped Software Portfolio",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "SoftwareApplication",
          name: "SlatePulse School ERP",
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web, PWA, Android, WhatsApp API",
          description:
            "AI-assisted, multi-tenant K-12 school operating system built for Indian schools across Primary, Upper Primary, and Senior Secondary tiers. Features LecturePulse AI, Question Paper Studio, 60-second Auto-Proxy substitution, offline-resilient attendance and gate/van handover sync, double-entry fee accounting with UPI intents and idempotent Tally Prime XML export, Board LOC compliance, QR-verified Transfer Certificates, and zero-login WhatsApp guardian magic links.",
          creator: {
            "@id": "https://panvitalabs.com/#organization",
          },
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "SoftwareApplication",
          name: "Samaaj Connect",
          applicationCategory: "SocialNetworkingApplication",
          operatingSystem: "Web, Cloud, Android",
          description:
            "A privacy-first digital platform mapping complex Indian family lineages, authenticating community registries, and powering local business directories.",
          creator: {
            "@id": "https://panvitalabs.com/#organization",
          },
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "SoftwareApplication",
          name: "EVdekho",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web",
          description:
            "Electric vehicle discovery, real-world range test, city guide, and side-by-side comparison platform built for Indian EV buyers.",
          creator: {
            "@id": "https://panvitalabs.com/#organization",
          },
        },
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "SoftwareApplication",
          name: "DineFlow Menu OS",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description:
            "Dynamic QR restaurant menu and live category catalog backed by Neon PostgreSQL and Prisma ORM.",
          creator: {
            "@id": "https://panvitalabs.com/#organization",
          },
        },
      },
      {
        "@type": "ListItem",
        position: 5,
        item: {
          "@type": "SoftwareApplication",
          name: "DocuChat Studio",
          applicationCategory: "ProductivityApplication",
          operatingSystem: "Web",
          description:
            "AI-assisted document workspace with XSS-sanitized Markdown rendering and dedicated print-ready PDF views.",
          creator: {
            "@id": "https://panvitalabs.com/#organization",
          },
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
    </>
  );
}
