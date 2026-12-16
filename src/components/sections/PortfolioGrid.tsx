"use client";

import React, { useState, useRef } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarCheck2,
  CheckCircle2,
  FileCheck,
  FileSpreadsheet,
  Landmark,
  Layers,
  Lock,
  MessageSquare,
  Mic,
  QrCode,
  Shield,
  Smartphone,
  UserCheck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  flagshipProducts,
  type FlagshipProduct,
  type ProductCategory,
} from "@/data/portfolio";
import { ProductCarousel } from "@/components/ui/ProductCarousel";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface PortfolioGridProps {
  selectedDeepDiveId: FlagshipProduct["id"];
  onSelectDeepDiveId: (id: FlagshipProduct["id"]) => void;
  onEnquireProduct: (productName: string) => void;
}

type ShippedFilter = "all" | ProductCategory;
type RolePreviewId = "principal" | "teacher" | "accountant" | "clerk" | "parent";
type ErpCategoryId = "all" | "academics" | "operations" | "finance" | "trust";

interface ErpFeature {
  id: string;
  category: Exclude<ErpCategoryId, "all">;
  title: string;
  description: string;
  badge: string;
  icon: React.ElementType;
}

const shippedFilters: { id: ShippedFilter; label: string }[] = [
  { id: "all", label: "All Shipped (5)" },
  { id: "Education", label: "Education" },
  { id: "Community & Civic", label: "Community" },
  { id: "Commerce & Mobility", label: "Commerce & Mobility" },
  { id: "AI & Productivity", label: "AI & Productivity" },
];

const rolePreviews: {
  id: RolePreviewId;
  label: string;
  headline: string;
  summary: string;
  items: { title: string; detail: string; status: string }[];
}[] = [
  {
    id: "principal",
    label: "Principal",
    headline: "60-Second Substitute Cover & Daily Class Progress",
    summary:
      "Fill absent-teacher periods fairly in under a minute and spot classes that are overloaded with too much homework.",
    items: [
      {
        title: "Period 3 · Class 8A Physics Substitute",
        detail: "Top suggested match: Anita Sharma (teaches same grade, free period, balanced workload)",
        status: "Ready to Approve",
      },
      {
        title: "Homework Overload Alert",
        detail: "Flags Class 7B automatically when 3 or more teachers assign homework on the same day",
        status: "Auto-Flagged",
      },
    ],
  },
  {
    id: "teacher",
    label: "Teacher",
    headline: "15-Second Voice Lesson Logs & Instant Exam Papers",
    summary:
      "Take roll call even without Wi-Fi and speak a quick 15-second note after class—AI formats the syllabus log and parent summary.",
    items: [
      {
        title: "15-Second Voice Note → Neat Class Summary",
        detail: "Chapter logged, weak topics marked for revision, and Hindi/English parent brief prepared",
        status: "Auto-Saved",
      },
      {
        title: "Printable Question Paper Builder",
        detail: "Creates balanced revision tests from taught chapters along with a Teacher Answer Key",
        status: "PDF Ready",
      },
    ],
  },
  {
    id: "accountant",
    label: "Accountant",
    headline: "UPI Receipts, Bank Statement Matching & Tally Export",
    summary:
      "Eliminate fee leakage with principal-approved waivers, automatic bank statement matching, and CA-ready Tally vouchers.",
    items: [
      {
        title: "Bank Statement Auto-Matching",
        detail: "Upload bank CSV to automatically match UPI/NEFT payments against pending student fees",
        status: "Bulk Matched",
      },
      {
        title: "One-Click Tally Prime Export",
        detail: "Exports clean Debit/Credit vouchers ready for your CA—with every edit permanently logged",
        status: "Tally Ready",
      },
    ],
  },
  {
    id: "clerk",
    label: "Office Clerk",
    headline: "1-Day Excel Onboarding, Board Lists & QR Certificates",
    summary:
      "Import your entire school's student list in one day and issue tamper-proof QR Transfer Certificates once dues are cleared.",
    items: [
      {
        title: "1-Day Student Roster Importer",
        detail: "Imports 500+ student rows in under a minute and highlights any phone/ID typos in Excel",
        status: "Fast Onboarding",
      },
      {
        title: "Board Exam Lists & QR Transfer Certificates",
        detail: "Prepares CBSE/ICSE/State Board lists and QR codes anyone can scan to verify authenticity",
        status: "QR Verified",
      },
    ],
  },
  {
    id: "parent",
    label: "Parent on WhatsApp",
    headline: "Zero-Login WhatsApp Links — No App Download Needed",
    summary:
      "Parents never have to install an app or remember a password—one secure WhatsApp link opens fee payments, alerts, and progress cards.",
    items: [
      {
        title: "One-Tap UPI Fee Payment & Receipt",
        detail: "Shows exact pending balance with instant GPay/PhonePe/UPI pay button and PDF receipt",
        status: "Zero App Install",
      },
      {
        title: "Attendance Alerts & Report Cards",
        detail: "Delivers holistic progress cards and attendance alerts while respecting quiet hours at night",
        status: "WhatsApp Native",
      },
    ],
  },
];

const erpCategories: { id: ErpCategoryId; label: string; count: number }[] = [
  { id: "all", label: "All Modules", count: 14 },
  { id: "academics", label: "AI Classroom", count: 3 },
  { id: "operations", label: "Campus Ops", count: 3 },
  { id: "finance", label: "Fees & Tally", count: 5 },
  { id: "trust", label: "Parents & Compliance", count: 3 },
];

const erpFeatures: ErpFeature[] = [
  {
    id: "lecturepulse-ai",
    category: "academics",
    title: "15-Second Voice & Photo Lesson Logs",
    description:
      "Teachers speak a quick voice note or snap a whiteboard photo—AI turns it into neat chapter logs, homework briefs, and bilingual parent updates, even with backup support offline.",
    badge: "LecturePulse AI",
    icon: Mic,
  },
  {
    id: "question-paper-studio",
    category: "academics",
    title: "Smart Question Paper & Answer Key Studio",
    description:
      "Generates balanced, printable exam papers and revision worksheets directly from topics actually taught in class—prioritizing weak chapters and including a Teacher Answer Key.",
    badge: "Printable PDF",
    icon: BookOpenCheck,
  },
  {
    id: "principal-digest",
    category: "academics",
    title: "Principal Daily Digest & Homework Watchdog",
    description:
      "Gives principals a period-by-period view of syllabus progress and alerts them whenever a class gets overloaded with 3 or more homework tasks on the same day.",
    badge: "Daily Digest",
    icon: Layers,
  },
  {
    id: "offline-sync-handover",
    category: "operations",
    title: "Offline Attendance & Safe Gate / Bus Handover",
    description:
      "Teachers and bus attendants mark attendance and scan student ID QR codes at the gate or van even without internet—everything syncs automatically once back online.",
    badge: "Works Offline",
    icon: Smartphone,
  },
  {
    id: "auto-proxy-engine",
    category: "operations",
    title: "60-Second Substitute Teacher Assignment",
    description:
      "When a teacher is on leave, automatically recommends free teachers ranked by subject fit, wing familiarity, fair weekly substitute count, and back-to-back period breaks.",
    badge: "< 60s Cover",
    icon: CalendarCheck2,
  },
  {
    id: "staff-leadership-hub",
    category: "operations",
    title: "Class Teacher & Role-Based Permissions",
    description:
      "Assigns homeroom Class Teachers per section and ensures every staff member only sees the classes, students, and actions meant for their role.",
    badge: "7 Staff Roles",
    icon: UserCheck,
  },
  {
    id: "fee-counter-upi",
    category: "finance",
    title: "Fee Counter & One-Tap UPI Payment Links",
    description:
      "Tracks every installment, late fine, and live balance with instant digital receipts and direct UPI pay links for cash, cheque, NEFT, or online payments.",
    badge: "UPI Ready",
    icon: Landmark,
  },
  {
    id: "maker-checker-concession",
    category: "finance",
    title: "Approval Lock on Fee Waivers & Discounts",
    description:
      "Fee concessions above the school limit stay locked until approved by the Principal or Trust Director—preventing unauthorized waivers or self-approval.",
    badge: "Zero Leakage",
    icon: Lock,
  },
  {
    id: "bank-utr-matcher",
    category: "finance",
    title: "Automatic Bank Statement Payment Matching",
    description:
      "Upload your school's bank statement CSV/Excel file to automatically match incoming NEFT and UPI transactions against pending student dues in bulk.",
    badge: "Bulk Reconcile",
    icon: FileSpreadsheet,
  },
  {
    id: "tally-prime-xml",
    category: "finance",
    title: "One-Click Tally Prime Accounting Export",
    description:
      "Exports balanced, duplicate-safe vouchers mapped to your school's fee heads so your Chartered Accountant never has to re-enter receipts into Tally.",
    badge: "Tally Ready",
    icon: FileCheck,
  },
  {
    id: "fee-audit-trail",
    category: "finance",
    title: "Permanent Staff Activity & Fee Audit Trail",
    description:
      "Records every receipt, fee waiver, ledger edit, bank match, Tally export, and profile view in an uneditable log tied to the staff member's account.",
    badge: "Full Audit Log",
    icon: Shield,
  },
  {
    id: "student-profiles-admissions",
    category: "trust",
    title: "Walk-In Admissions & 1-Day Excel Roster Import",
    description:
      "Tracks admission enquiries from walk-in to enrollment and lets clerks upload your existing Excel/CSV student register in minutes with guided error-fix sheets.",
    badge: "1-Day Setup",
    icon: Users,
  },
  {
    id: "compliance-loc-tc",
    category: "trust",
    title: "Board Exam Lists, 75% Alerts & QR Transfer Certificates",
    description:
      "Validates CBSE/ICSE/State Board student data, warns parents below 75% attendance, generates NEP Holistic Progress Cards, and issues QR-verified Transfer Certificates.",
    badge: "QR Verification",
    icon: QrCode,
  },
  {
    id: "whatsapp-magic-links",
    category: "trust",
    title: "WhatsApp Bridge & Zero-Login Parent Links",
    description:
      "Sends secure, personalized WhatsApp links to parents for fees, attendance, and report cards—with configurable night quiet hours and zero password headaches.",
    badge: "No App Needed",
    icon: MessageSquare,
  },
];

const schoolRoles = [
  "Trust Director",
  "Principal",
  "Accountant",
  "Office Clerk",
  "Class Teacher",
  "Bus / Gate Attendant",
  "Platform Admin",
];

export function PortfolioGrid({
  selectedDeepDiveId,
  onSelectDeepDiveId,
  onEnquireProduct,
}: PortfolioGridProps) {
  const [filter, setFilter] = useState<ShippedFilter>("all");
  const [activeRole, setActiveRole] = useState<RolePreviewId>("principal");
  const [activeErpCategory, setActiveErpCategory] = useState<ErpCategoryId>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visibleProducts =
    filter === "all"
      ? flagshipProducts
      : flagshipProducts.filter((p) => p.category === filter);

  const deepDiveProduct =
    flagshipProducts.find((p) => p.id === selectedDeepDiveId) ?? flagshipProducts[0];

  const visibleErpFeatures =
    activeErpCategory === "all"
      ? erpFeatures
      : erpFeatures.filter((f) => f.category === activeErpCategory);

  const activeRolePreview =
    rolePreviews.find((r) => r.id === activeRole) ?? rolePreviews[0];

  const handleCategoryKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = erpCategories.length;
    let nextIndex: number | null = null;

    if (e.key === "ArrowRight") nextIndex = (index + 1) % count;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + count) % count;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = count - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveErpCategory(erpCategories[nextIndex].id);
      const nextBtn = tabRefs.current[nextIndex];
      if (nextBtn) {
        nextBtn.focus();
        nextBtn.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    }
  };

  return (
    <section id="products" className="scroll-mt-24 py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Shipped Products Header & Category Filter */}
        <Reveal className="space-y-6 pb-8 border-b border-[#EBEBEB]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E03E52]">
              Live &amp; Shipped Product Showcase
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222222] mt-1">
              5 real products built, tested, and ready to explore
            </h2>
            <p className="text-base text-[#6A6A6A] mt-2 leading-relaxed">
              Swipe through each product&apos;s visual gallery to see how schools, communities,
              restaurants, and teams use our software every day.
            </p>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter shipped products"
          >
            {shippedFilters.map((f) => {
              const isSelected = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "flex-none px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]",
                    isSelected
                      ? "bg-[#222222] text-white border-[#222222]"
                      : "bg-white text-[#222222] border-[#DDDDDD] hover:border-[#222222]"
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Shipped Product Cards Grid with Multi-Slide Carousels */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProducts.map((product, idx) => {
            const isSelected = selectedDeepDiveId === product.id;
            return (
              <Reveal key={product.id} delayMs={Math.min(idx * 70, 210)}>
                <article
                  className={cn(
                    "h-full rounded-3xl border bg-white p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between",
                    isSelected
                      ? "border-[#222222] shadow-airbnb-card"
                      : "border-[#EBEBEB] hover:border-[#DDDDDD] hover:shadow-airbnb-soft"
                  )}
                >
                  <div>
                    {/* Visual Product Image Carousel */}
                    <div className="mb-4">
                      <ProductCarousel
                        ariaLabel={`${product.name} screenshots`}
                        slides={product.slides}
                        aspectClass="aspect-[16/10]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008A05]">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#008A05]"
                          aria-hidden="true"
                        />
                        {product.stage}
                      </span>
                      <span className="text-xs font-medium text-[#6A6A6A]">
                        {product.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#222222]">{product.name}</h3>
                    <p className="text-xs font-medium text-[#6A6A6A] mt-0.5">
                      {product.tagline}
                    </p>

                    <p className="text-sm text-[#6A6A6A] mt-2.5 leading-relaxed">
                      {product.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {product.deliverables.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-[#222222]"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#008A05] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EBEBEB] flex items-center justify-between gap-3">
                    <a
                      href="#product-deep-dive"
                      onClick={() => onSelectDeepDiveId(product.id)}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#222222] underline underline-offset-4 hover:text-[#E03E52] transition-colors"
                    >
                      <span>See full details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onEnquireProduct(product.name)}
                      className="px-4 py-2 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-xs font-semibold transition-colors"
                    >
                      Book Demo
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Product Deep-Dive (Supports All 5 Shipped Systems) */}
        <div
          id="product-deep-dive"
          className="scroll-mt-24 mt-20 pt-16 border-t border-[#EBEBEB]"
        >
          <span id="slatepulse-erp" className="scroll-mt-24 block" />

          {/* Deep-Dive Product Switcher */}
          <div className="space-y-5 pb-8 border-b border-[#EBEBEB]">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E03E52]">
                Product Walkthrough &amp; Feature Explorer
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#222222] mt-1">
                Take a closer look at each product
              </h3>
            </div>

            <div
              className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
              role="group"
              aria-label="Select product to inspect"
            >
              {flagshipProducts.map((p) => {
                const isSelected = p.id === deepDiveProduct.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectDeepDiveId(p.id)}
                    className={cn(
                      "flex-none px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]",
                      isSelected
                        ? "bg-[#222222] text-white border-[#222222]"
                        : "bg-white text-[#222222] border-[#DDDDDD] hover:border-[#222222]"
                    )}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Deep-Dive Content + Sticky Enquiry Card */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-10">
              {/* Overview & Large Visual Carousel */}
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#008A05]">
                  <span className="w-2 h-2 rounded-full bg-[#008A05]" aria-hidden="true" />
                  <span>
                    {deepDiveProduct.stage} · {deepDiveProduct.metricsLabel}
                  </span>
                </div>

                <h4 className="text-3xl font-bold tracking-tight text-[#222222]">
                  {deepDiveProduct.name}
                </h4>
                <p className="text-base font-medium text-[#222222] leading-relaxed">
                  {deepDiveProduct.tagline}
                </p>

                <ProductCarousel
                  key={deepDiveProduct.id}
                  ariaLabel={`${deepDiveProduct.name} gallery`}
                  slides={deepDiveProduct.slides}
                  aspectClass="aspect-[16/9]"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />

                <p className="text-sm sm:text-base text-[#6A6A6A] leading-relaxed">
                  {deepDiveProduct.summary}
                </p>

                <div className="rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                    Why Teams Switch To {deepDiveProduct.name}
                  </div>
                  <p className="text-sm text-[#6A6A6A] mt-1 leading-relaxed">
                    {deepDiveProduct.problemSolved}
                  </p>
                </div>
              </div>

              {deepDiveProduct.id === "slatepulse-erp" ? (
                <>
                  {/* Role Preview Switcher for SlatePulse */}
                  <div className="pt-8 border-t border-[#EBEBEB] space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h5 className="text-lg font-bold text-[#222222]">
                        Built for everyone at your school
                      </h5>
                      <span className="text-xs text-[#6A6A6A]">Select a role to preview</span>
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                      {rolePreviews.map((role) => {
                        const isSelected = activeRole === role.id;
                        return (
                          <button
                            key={role.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setActiveRole(role.id)}
                            className={cn(
                              "flex-none px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]",
                              isSelected
                                ? "bg-[#222222] text-white border-[#222222]"
                                : "bg-white text-[#222222] border-[#DDDDDD] hover:border-[#222222]"
                            )}
                          >
                            {role.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] p-5 sm:p-6 space-y-4">
                      <div>
                        <div className="text-base font-bold text-[#222222]">
                          {activeRolePreview.headline}
                        </div>
                        <p className="text-sm text-[#6A6A6A] mt-1">{activeRolePreview.summary}</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeRolePreview.items.map((item) => (
                          <div
                            key={item.title}
                            className="rounded-xl bg-white border border-[#EBEBEB] p-4 flex flex-col justify-between gap-2"
                          >
                            <div>
                              <div className="text-sm font-semibold text-[#222222]">
                                {item.title}
                              </div>
                              <p className="text-xs text-[#6A6A6A] mt-1 leading-relaxed">
                                {item.detail}
                              </p>
                            </div>
                            <span className="inline-flex w-fit items-center gap-1.5 text-[11px] font-semibold text-[#008A05]">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {item.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* All 14 SlatePulse Features in Plain Language */}
                  <div className="pt-8 border-t border-[#EBEBEB] space-y-6">
                    <div>
                      <h5 className="text-xl font-bold text-[#222222]">
                        Everything included in SlatePulse School ERP (14 features)
                      </h5>
                      <p className="text-sm text-[#6A6A6A] mt-1">
                        Ready out of the box for Primary, Upper Primary, and Senior Secondary
                        schools.
                      </p>
                    </div>

                    <div
                      role="tablist"
                      aria-label="SlatePulse School ERP feature categories"
                      className="flex items-center gap-4 sm:gap-5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden border-b border-[#EBEBEB]"
                    >
                      {erpCategories.map((category, idx) => {
                        const isSelected = activeErpCategory === category.id;
                        return (
                          <button
                            key={category.id}
                            ref={(el) => {
                              tabRefs.current[idx] = el;
                            }}
                            type="button"
                            role="tab"
                            id={`erp-tab-${category.id}`}
                            aria-selected={isSelected}
                            tabIndex={isSelected ? 0 : -1}
                            onClick={() => setActiveErpCategory(category.id)}
                            onKeyDown={(e) => handleCategoryKeyDown(e, idx)}
                            className={cn(
                              "relative flex-none pb-3 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]",
                              isSelected
                                ? "text-[#222222]"
                                : "text-[#6A6A6A] hover:text-[#222222]"
                            )}
                          >
                            <span>
                              {category.label} ({category.count})
                            </span>
                            {isSelected && (
                              <span
                                aria-hidden="true"
                                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#222222]"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div
                      role="tabpanel"
                      aria-labelledby={`erp-tab-${activeErpCategory}`}
                      tabIndex={0}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 focus:outline-none"
                    >
                      {visibleErpFeatures.map((feature) => {
                        const FeatureIcon = feature.icon;
                        return (
                          <div key={feature.id} className="flex items-start gap-3.5">
                            <FeatureIcon
                              className="w-5 h-5 text-[#222222] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h6 className="text-sm font-bold text-[#222222]">
                                  {feature.title}
                                </h6>
                                <span className="text-[11px] font-semibold text-[#6A6A6A] bg-[#F7F7F7] px-2 py-0.5 rounded-full">
                                  {feature.badge}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-[#6A6A6A] leading-relaxed">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : (
                <div className="pt-8 border-t border-[#EBEBEB] space-y-8">
                  <div className="space-y-4">
                    <h5 className="text-lg font-bold text-[#222222]">
                      Key benefits &amp; capabilities
                    </h5>
                    <ul className="space-y-2.5">
                      {deepDiveProduct.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#6A6A6A]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-[#EBEBEB]">
                    <h5 className="text-lg font-bold text-[#222222]">What&apos;s included</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {deepDiveProduct.deliverables.map((del) => (
                        <div
                          key={del}
                          className="rounded-xl bg-[#F7F7F7] border border-[#EBEBEB] p-4 text-sm font-semibold text-[#222222]"
                        >
                          {del}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Deployment / Enquiry Card */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-[#DDDDDD] bg-white p-6 sm:p-7 shadow-airbnb-card space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xl font-bold text-[#222222]">
                      {deepDiveProduct.name}
                    </div>
                    <p className="text-xs sm:text-sm text-[#6A6A6A] mt-0.5">
                      {deepDiveProduct.metricsLabel}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F7F7F7] border border-[#EBEBEB] text-xs font-semibold text-[#008A05] shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#008A05]" aria-hidden="true" />
                    {deepDiveProduct.stage}
                  </span>
                </div>

                {deepDiveProduct.id === "slatepulse-erp" ? (
                  <div className="rounded-xl border border-[#DDDDDD] overflow-hidden divide-y divide-[#DDDDDD]">
                    <div className="grid grid-cols-2 divide-x divide-[#DDDDDD]">
                      <div className="p-3.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#222222]">
                          School Tiers
                        </div>
                        <div className="text-xs sm:text-sm text-[#6A6A6A] mt-0.5">
                          Primary, UPS &amp; Classes 9–12
                        </div>
                      </div>
                      <div className="p-3.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#222222]">
                          Onboarding
                        </div>
                        <div className="text-xs sm:text-sm text-[#6A6A6A] mt-0.5">
                          1-Day Excel Roster Setup
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 divide-x divide-[#DDDDDD]">
                      <div className="p-3.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#222222]">
                          Parent Access
                        </div>
                        <div className="text-xs sm:text-sm text-[#6A6A6A] mt-0.5">
                          WhatsApp Link (No App)
                        </div>
                      </div>
                      <div className="p-3.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#222222]">
                          Accounting
                        </div>
                        <div className="text-xs sm:text-sm text-[#6A6A6A] mt-0.5">
                          Tally Prime + Bank Match
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                      Included Modules
                    </div>
                    <ul className="space-y-2">
                      {deepDiveProduct.deliverables.map((del) => (
                        <li
                          key={del}
                          className="flex items-center gap-2 text-xs sm:text-sm text-[#222222]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onEnquireProduct(deepDiveProduct.name)}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#E03E52] hover:bg-[#C83246] text-white text-sm sm:text-base font-semibold transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E03E52]"
                  >
                    {deepDiveProduct.ctaLabel}
                  </button>
                  <p className="text-center text-xs text-[#6A6A6A]">
                    Deploy as a ready product or customize for your organization
                  </p>
                </div>

                {deepDiveProduct.id === "slatepulse-erp" && (
                  <div className="pt-5 border-t border-[#EBEBEB] space-y-2.5">
                    <div className="text-xs font-bold text-[#222222]">
                      Dedicated Login for All 7 School Roles
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {schoolRoles.map((role) => (
                        <span
                          key={role}
                          className="px-2.5 py-1 rounded-full bg-[#F7F7F7] border border-[#EBEBEB] text-[11px] font-medium text-[#222222]"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
