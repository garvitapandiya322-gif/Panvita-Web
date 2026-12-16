"use client";

import React, { useState, useRef } from "react";
import {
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

export const schoolRoles = [
  "Trust Director",
  "Principal",
  "Accountant",
  "Office Clerk",
  "Class Teacher",
  "Bus / Gate Attendant",
  "Platform Admin",
];

/**
 * Interactive SlatePulse School ERP role switcher and 14-module catalog rendered on /products/slatepulse-erp.
 */
export function SlatePulseDetails() {
  const [activeRole, setActiveRole] = useState<RolePreviewId>("principal");
  const [activeErpCategory, setActiveErpCategory] = useState<ErpCategoryId>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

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
    <div className="space-y-14">
      {/* Role Preview Switcher */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#222222]">
              Built for everyone at your school
            </h2>
            <p className="text-sm text-[#6A6A6A] mt-1">
              Dedicated portals for all 7 staff roles plus zero-login parent links on WhatsApp.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#6A6A6A]">Select a role to preview</span>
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

        <div className="rounded-3xl bg-[#F7F7F7] border border-[#EBEBEB] p-6 sm:p-8 space-y-5">
          <div>
            <div className="text-lg font-bold text-[#222222]">
              {activeRolePreview.headline}
            </div>
            <p className="text-sm text-[#6A6A6A] mt-1">{activeRolePreview.summary}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeRolePreview.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-[#EBEBEB] p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-semibold text-[#222222]">
                    {item.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#6A6A6A] mt-1 leading-relaxed">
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

      {/* All 14 Modules */}
      <div className="pt-10 border-t border-[#EBEBEB] space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#222222]">
            Everything included in SlatePulse School ERP (14 modules)
          </h2>
          <p className="text-sm text-[#6A6A6A] mt-1">
            Ready out of the box for Primary, Upper Primary, and Senior Secondary schools.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="SlatePulse School ERP feature categories"
          className="flex items-center gap-4 sm:gap-6 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden border-b border-[#EBEBEB]"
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
          className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7 focus:outline-none"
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
                    <h3 className="text-sm sm:text-base font-bold text-[#222222]">
                      {feature.title}
                    </h3>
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
    </div>
  );
}
