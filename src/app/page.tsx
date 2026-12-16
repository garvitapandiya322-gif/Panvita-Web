"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/sections/Hero";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { PipelineGrid } from "@/components/sections/PipelineGrid";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CoreEngine } from "@/components/sections/CoreEngine";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { FoundersNote } from "@/components/sections/FoundersNote";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { Footer } from "@/components/navigation/Footer";
import { PartnerModal } from "@/components/modals/PartnerModal";
import {
  allProductNamesForSelect,
  type FlagshipProduct,
  type InquiryTrack,
} from "@/data/portfolio";

export default function HomePage() {
  const [selectedDeepDiveId, setSelectedDeepDiveId] =
    useState<FlagshipProduct["id"]>("slatepulse-erp");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [enquiryTrack, setEnquiryTrack] = useState<InquiryTrack>("service");
  const [enquiryInterest, setEnquiryInterest] = useState<string>(
    "Custom Software / New Venture Partnership"
  );
  const [modalMessage, setModalMessage] = useState("");
  const [modalSessionKey, setModalSessionKey] = useState(0);

  const openModalWithContext = (
    track: InquiryTrack,
    interestLabel: string,
    message = ""
  ) => {
    const matchedOption =
      allProductNamesForSelect.find((opt) =>
        opt.toLowerCase().includes(interestLabel.toLowerCase())
      ) ?? interestLabel;

    setEnquiryTrack(track);
    setEnquiryInterest(matchedOption);
    setModalMessage(message);
    setModalSessionKey((k) => k + 1);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col">
      <Navbar
        onOpenEnquiryModal={() =>
          openModalWithContext(
            "service",
            "Custom Software / New Venture Partnership",
            ""
          )
        }
      />

      <main className="flex-1">
        <Hero
          onSelectProduct={(id) => setSelectedDeepDiveId(id)}
          onStartProject={() =>
            openModalWithContext(
              "service",
              "Custom Software / New Venture Partnership",
              ""
            )
          }
        />

        <ServicesSection
          onEnquireService={(serviceTitle) =>
            openModalWithContext(
              "service",
              serviceTitle,
              `Looking to scope a custom project under: ${serviceTitle}.`
            )
          }
        />

        <PortfolioGrid
          selectedDeepDiveId={selectedDeepDiveId}
          onSelectDeepDiveId={(id) => setSelectedDeepDiveId(id)}
          onEnquireProduct={(productName) => {
            const isPilotPrefill = productName.startsWith("SlatePulse School ERP — ");
            const targetProduct = isPilotPrefill ? "SlatePulse School ERP" : productName;
            const customMsg = isPilotPrefill
              ? productName.replace("SlatePulse School ERP — ", "")
              : `Interested in ${productName} — please share a live walkthrough and deployment details.`;
            openModalWithContext("product", targetProduct, customMsg);
          }}
        />

        <PipelineGrid
          onInspectShipped={(id) => setSelectedDeepDiveId(id)}
          onEnquirePipeline={(pipelineName) =>
            openModalWithContext(
              "pipeline",
              pipelineName,
              `Interested in early access or co-building ${pipelineName}.`
            )
          }
        />

        <CaseStudiesSection />

        <CoreEngine />

        <FoundersNote />

        <EnquirySection
          selectedTrack={enquiryTrack}
          selectedInterest={enquiryInterest}
          onChangeTrack={setEnquiryTrack}
          onChangeInterest={setEnquiryInterest}
        />
      </main>

      <Footer
        onOpenEnquiryModal={() =>
          openModalWithContext(
            "service",
            "Custom Software / New Venture Partnership",
            ""
          )
        }
      />

      <PartnerModal
        key={modalSessionKey}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTrack={enquiryTrack}
        defaultInterest={enquiryInterest}
        defaultMessage={modalMessage}
      />
    </div>
  );
}
