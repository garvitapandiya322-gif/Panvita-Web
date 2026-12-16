"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenEnquiryModal?: () => void;
}

export function Navbar({ onOpenEnquiryModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Products (12)", href: "#products" },
    { name: "Pipeline", href: "#pipeline" },
    { name: "Services", href: "#services" },
    { name: "Case Studies", href: "#case-studies" },
    { name: "Our Story", href: "#founder-note" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-200 bg-white/95 backdrop-blur-md border-b",
        isScrolled ? "border-[#DDDDDD] shadow-airbnb-soft" : "border-[#EBEBEB]"
      )}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
        aria-label="Main Navigation"
      >
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#E03E52] text-white font-bold text-sm tracking-tight">
            PV
          </span>
          <span className="font-bold text-lg tracking-tight text-[#222222]">
            panvita<span className="font-medium text-[#6A6A6A]">labs</span>
          </span>
        </Link>

        {/* Centered Airbnb-Inspired Pill Nav */}
        <div className="hidden lg:flex items-center rounded-full border border-[#DDDDDD] bg-white shadow-airbnb-pill px-2 py-1.5">
          {navLinks.map((link, idx) => (
            <React.Fragment key={link.name}>
              {idx > 0 && <span aria-hidden="true" className="h-4 w-px bg-[#EBEBEB]" />}
              <a
                href={link.href}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#222222] hover:bg-[#F7F7F7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
              >
                {link.name}
              </a>
            </React.Fragment>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href="#enquire"
            className="px-4 py-2 rounded-full text-sm font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={onOpenEnquiryModal}
            className="px-5 py-2.5 rounded-full text-sm font-semibold bg-[#E03E52] hover:bg-[#C83246] text-white transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E03E52]"
          >
            Start a Project
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          className="lg:hidden p-2.5 rounded-full border border-[#DDDDDD] text-[#222222] hover:bg-[#F7F7F7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#EBEBEB] px-4 py-5 space-y-1.5 shadow-airbnb-card">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-medium text-[#222222] hover:bg-[#F7F7F7] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-[#EBEBEB] flex flex-col gap-2.5">
            <a
              href="#enquire"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3 px-4 rounded-xl border border-[#DDDDDD] text-center text-sm font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors"
            >
              Contact &amp; Scoping Form
            </a>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenEnquiryModal?.();
              }}
              className="w-full py-3 px-4 rounded-xl bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors"
            >
              Start a Project / Book Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
