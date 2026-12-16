import type { Metadata } from "next";
import { PipelineShowcaseClient } from "@/components/sections/PipelineShowcaseClient";

export const metadata: Metadata = {
  title: "Upcoming Products in Pipeline & Pilot Stage (7 Ventures)",
  description:
    "Explore PanVita Labs' 7 upcoming software products in pilot and pipeline stages—City OS, ClinicPulse, KiranaLedger, MandiSetu, FleetPulse Transit, GramPassbook, and SkillBridge Local. Apply as a founding pilot partner.",
  keywords: [
    "PanVita Labs Pipeline",
    "City OS Municipal App",
    "ClinicPulse Dispensary OS",
    "KiranaLedger WhatsApp POS",
    "MandiSetu Agri Software",
    "FleetPulse School Bus App",
    "GramPassbook Housing Society",
    "SkillBridge Local Hiring",
  ],
  alternates: {
    canonical: "/pipeline",
  },
  openGraph: {
    title: "Upcoming Products in Pipeline & Pilot Stage | PanVita Labs",
    description:
      "Detailed roadmap, Day-1 pilot modules, integrations, and founding partner benefits for all 7 upcoming PanVita Labs software ventures.",
    url: "https://panvitalabs.com/pipeline",
  },
};

export default function PipelinePage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://panvitalabs.com" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Pipeline & Pilot Ventures",
        item: "https://panvitalabs.com/pipeline",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PipelineShowcaseClient />
    </>
  );
}
