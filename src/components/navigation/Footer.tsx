"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/contact";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface FooterProps {
  onOpenEnquiryModal?: () => void;
}

export function Footer({ onOpenEnquiryModal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const columns = [
    {
      title: "Shipped Products",
      links: [
        { name: "All 12 Products", href: "/products" },
        { name: "SlatePulse School ERP", href: "/products/slatepulse-erp" },
        { name: "Samaaj Connect", href: "/#products" },
        { name: "EVdekho & DineFlow", href: "/#products" },
        { name: "DocuChat Studio", href: "/#products" },
      ],
    },
    {
      title: "Pipeline (7 Ventures)",
      links: [
        { name: "Full Pipeline & Pilots", href: "/pipeline" },
        { name: "City OS & SkillBridge", href: "/pipeline#city-os" },
        { name: "ClinicPulse / Dispensary OS", href: "/pipeline#clinicpulse" },
        { name: "KiranaLedger & MandiSetu", href: "/pipeline#kirana-ledger" },
        { name: "FleetPulse & GramPassbook", href: "/pipeline#fleetpulse" },
      ],
    },
    {
      title: "Services & Case Studies",
      links: [
        { name: "Custom Delivery Services", href: "/services" },
        { name: "All Case Studies", href: "/case-studies" },
        { name: "SlatePulse Case Study", href: "/case-studies/slatepulse-k12-school-erp" },
        { name: "Samaaj Connect Case Study", href: "/case-studies/samaaj-connect-community-platform" },
        { name: "Founders' Note", href: "/#founder-note" },
      ],
    },
    {
      title: "Enquire & Connect",
      links: [
        { name: "Scope a Project / Demo", href: "/#enquire", action: "modal" as const },
        {
          name: "Chat on WhatsApp",
          href: buildWhatsAppUrl("Hi PanVita Labs, I'd like to discuss your products or services."),
          external: true,
        },
        { name: "Enquiry & Scoping Form", href: "/#enquire" },
        { name: "Twitter / X", href: "https://twitter.com", external: true },
        { name: "GitHub", href: "https://github.com", external: true },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t border-[#DDDDDD] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-[#EBEBEB]">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" aria-label="PanVita Labs Home" className="inline-flex items-center">
              <BrandLogo size="sm" />
            </Link>

            <p className="text-sm text-[#6A6A6A] max-w-sm leading-relaxed">
              Product studio &amp; custom engineering partner building ready-to-deploy ERPs,
              community platforms, AI tools, and custom software across India.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PanVita Labs on Twitter"
                className="w-9 h-9 rounded-full border border-[#DDDDDD] bg-white flex items-center justify-center text-[#222222] hover:border-[#222222] transition-colors"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PanVita Labs on GitHub"
                className="w-9 h-9 rounded-full border border-[#DDDDDD] bg-white flex items-center justify-center text-[#222222] hover:border-[#222222] transition-colors"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PanVita Labs on LinkedIn"
                className="w-9 h-9 rounded-full border border-[#DDDDDD] bg-white flex items-center justify-center text-[#222222] hover:border-[#222222] transition-colors"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                {col.title}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.name}>
                    {"action" in link && link.action === "modal" && onOpenEnquiryModal ? (
                      <button
                        type="button"
                        onClick={onOpenEnquiryModal}
                        className="text-[#6A6A6A] hover:text-[#222222] hover:underline transition-colors text-left"
                      >
                        {link.name}
                      </button>
                    ) : "external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#6A6A6A] hover:text-[#222222] hover:underline transition-colors"
                      >
                        <span>{link.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[#6A6A6A] hover:text-[#222222] hover:underline transition-colors"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6A6A6A]">
          <p>© {currentYear} PanVita Labs. All rights reserved.</p>
          <p>30-Day Free School Pilot · 2-Week Custom Prototype Sprints</p>
        </div>
      </div>
    </footer>
  );
}
