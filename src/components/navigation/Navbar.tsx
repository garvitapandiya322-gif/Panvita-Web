"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface NavbarProps {
  onOpenEnquiryModal?: () => void;
}

export function Navbar({ onOpenEnquiryModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Products (12)", href: "/products", matchPrefix: "/products" },
    { name: "Pipeline (7)", href: "/pipeline", matchPrefix: "/pipeline" },
    { name: "SlatePulse", href: "/products/slatepulse-erp", exact: "/products/slatepulse-erp" },
    { name: "Services", href: "/services", matchPrefix: "/services" },
    { name: "Case Studies", href: "/case-studies", matchPrefix: "/case-studies" },
  ];

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (link.exact) return pathname === link.exact;
    if (link.matchPrefix === "/products") {
      return pathname === "/products";
    }
    return link.matchPrefix ? pathname.startsWith(link.matchPrefix) : false;
  };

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
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          aria-label="PanVita Labs Home"
          className="flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Centered Hub-and-Spoke Pill Nav */}
        <div className="hidden lg:flex items-center rounded-full border border-[#DDDDDD] bg-white shadow-airbnb-pill px-2 py-1.5">
          {navLinks.map((link, idx) => {
            const active = isLinkActive(link);
            return (
              <React.Fragment key={link.name}>
                {idx > 0 && <span aria-hidden="true" className="h-4 w-px bg-[#EBEBEB]" />}
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-4 py-1.5 rounded-full text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]",
                    active
                      ? "bg-[#222222] text-white font-semibold"
                      : "text-[#222222] font-medium hover:bg-[#F7F7F7]"
                  )}
                >
                  {link.name}
                </Link>
              </React.Fragment>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/#enquire"
            className="px-4 py-2 rounded-full text-sm font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
          >
            Enquire
          </Link>

          {onOpenEnquiryModal ? (
            <button
              type="button"
              onClick={onOpenEnquiryModal}
              className="px-5 py-2.5 rounded-full text-sm font-semibold bg-[#E03E52] hover:bg-[#C83246] text-white transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E03E52]"
            >
              Start a Project
            </button>
          ) : (
            <Link
              href="/#enquire"
              className="px-5 py-2.5 rounded-full text-sm font-semibold bg-[#E03E52] hover:bg-[#C83246] text-white transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E03E52]"
            >
              Start a Project
            </Link>
          )}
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
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={() => setIsMobileMenuOpen(false)}
            className={cn(
              "block px-4 py-3 rounded-xl text-base font-medium transition-colors",
              pathname === "/"
                ? "bg-[#F7F7F7] font-semibold text-[#222222]"
                : "text-[#222222] hover:bg-[#F7F7F7]"
            )}
          >
            Home
          </Link>
          {navLinks.map((link) => {
            const active = isLinkActive(link);
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-xl text-base font-medium transition-colors",
                  active
                    ? "bg-[#F7F7F7] font-semibold text-[#222222]"
                    : "text-[#222222] hover:bg-[#F7F7F7]"
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#EBEBEB] flex flex-col gap-2.5">
            <Link
              href="/#enquire"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3 px-4 rounded-xl border border-[#DDDDDD] text-center text-sm font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors"
            >
              Enquire &amp; Scoping Form
            </Link>
            {onOpenEnquiryModal ? (
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenEnquiryModal();
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors"
              >
                Start a Project
              </button>
            ) : (
              <Link
                href="/#enquire"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-xl bg-[#E03E52] hover:bg-[#C83246] text-white text-center text-sm font-semibold transition-colors"
              >
                Start a Project
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
