import React from "react";
import { Check, Minus, X } from "lucide-react";

const rows = [
  {
    feature: "Parent App Download Required?",
    slatepulse: { text: "No — One-Tap WhatsApp Links", status: "good" as const },
    whatsappExcel: { text: "Noisy Group Chats Only", status: "neutral" as const },
    curriculumBundles: { text: "Mandatory Student/Parent App", status: "bad" as const },
    hardwareErps: { text: "Separate Login App Required", status: "bad" as const },
  },
  {
    feature: "Works With Your CA's Tally Prime?",
    slatepulse: { text: "Yes — One-Click Tally Export", status: "good" as const },
    whatsappExcel: { text: "Manual Re-Entry Every Month", status: "bad" as const },
    curriculumBundles: { text: "Not Built for CA Accounting", status: "bad" as const },
    hardwareErps: { text: "Extra Add-On or Manual Export", status: "neutral" as const },
  },
  {
    feature: "Keep Your Own Books & Curriculum?",
    slatepulse: { text: "100% School Autonomy", status: "good" as const },
    whatsappExcel: { text: "100% Freedom", status: "good" as const },
    curriculumBundles: { text: "Locked to Vendor Books & Kits", status: "bad" as const },
    hardwareErps: { text: "Yes — Bring Your Own Books", status: "good" as const },
  },
  {
    feature: "Smartboards or RFID Hardware Needed?",
    slatepulse: { text: "None — Runs on Staff Phones", status: "good" as const },
    whatsappExcel: { text: "None", status: "good" as const },
    curriculumBundles: { text: "Tablets / AV Kits Bundled", status: "bad" as const },
    hardwareErps: { text: "Biometric / RFID / Smart Boards", status: "bad" as const },
  },
  {
    feature: "Offline Roll Call & Gate Handover?",
    slatepulse: { text: "Yes — Syncs When Back Online", status: "good" as const },
    whatsappExcel: { text: "Paper Registers Only", status: "neutral" as const },
    curriculumBundles: { text: "Limited Offline Sync", status: "neutral" as const },
    hardwareErps: { text: "Requires Active Campus Network", status: "bad" as const },
  },
  {
    feature: "Onboarding & Trial Risk",
    slatepulse: { text: "30-Day Free Pilot · 1-Day Setup", status: "good" as const },
    whatsappExcel: { text: "Error-Prone Manual Files", status: "bad" as const },
    curriculumBundles: { text: "Multi-Year Contract Lock-In", status: "bad" as const },
    hardwareErps: { text: "Weeks of Setup & Training", status: "neutral" as const },
  },
];

function StatusIcon({ status }: { status: "good" | "neutral" | "bad" }) {
  if (status === "good") {
    return (
      <span className="w-5 h-5 rounded-full bg-[#008A05]/10 text-[#008A05] inline-flex items-center justify-center shrink-0">
        <Check className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    );
  }
  if (status === "bad") {
    return (
      <span className="w-5 h-5 rounded-full bg-[#E03E52]/10 text-[#E03E52] inline-flex items-center justify-center shrink-0">
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    );
  }
  return (
    <span className="w-5 h-5 rounded-full bg-[#F7F7F7] text-[#6A6A6A] inline-flex items-center justify-center shrink-0">
      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
    </span>
  );
}

export function ComparisonMatrix() {
  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-[#E03E52]">
          Why Schools Switch to SlatePulse
        </p>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#222222] mt-1">
          How SlatePulse compares to common alternatives
        </h3>
        <p className="text-sm sm:text-base text-[#6A6A6A] mt-2">
          Built for schools that want daily reliability without locking into expensive books,
          hardware panels, or clunky parent apps.
        </p>
      </div>

      <div className="rounded-2xl border border-[#DDDDDD] bg-white overflow-x-auto shadow-airbnb-soft">
        <table className="w-full min-w-[720px] text-left border-collapse">
          <caption className="sr-only">
            Comparison of SlatePulse School ERP against WhatsApp &amp; Excel, Curriculum-Locked
            Bundles, and Hardware-Heavy ERPs
          </caption>
          <thead>
            <tr className="border-b border-[#EBEBEB] bg-[#F7F7F7]">
              <th scope="col" className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-[#6A6A6A]">
                Decision Factor
              </th>
              <th scope="col" className="py-4 px-5 text-sm font-bold text-[#222222] bg-[#E03E52]/[0.05] border-x border-[#E03E52]/20">
                SlatePulse (PanVita)
              </th>
              <th scope="col" className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-[#6A6A6A]">
                WhatsApp &amp; Excel
              </th>
              <th scope="col" className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-[#6A6A6A]">
                Curriculum Bundles
              </th>
              <th scope="col" className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-[#6A6A6A]">
                Hardware-Heavy ERPs
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EBEBEB] text-xs sm:text-sm">
            {rows.map((row) => (
              <tr key={row.feature} className="hover:bg-[#F7F7F7]/50 transition-colors">
                <th scope="row" className="py-4 px-5 font-semibold text-[#222222]">
                  {row.feature}
                </th>
                <td className="py-4 px-5 bg-[#E03E52]/[0.03] border-x border-[#E03E52]/15 font-semibold text-[#222222]">
                  <div className="flex items-center gap-2">
                    <StatusIcon status={row.slatepulse.status} />
                    <span>{row.slatepulse.text}</span>
                  </div>
                </td>
                <td className="py-4 px-5 text-[#6A6A6A]">
                  <div className="flex items-center gap-2">
                    <StatusIcon status={row.whatsappExcel.status} />
                    <span>{row.whatsappExcel.text}</span>
                  </div>
                </td>
                <td className="py-4 px-5 text-[#6A6A6A]">
                  <div className="flex items-center gap-2">
                    <StatusIcon status={row.curriculumBundles.status} />
                    <span>{row.curriculumBundles.text}</span>
                  </div>
                </td>
                <td className="py-4 px-5 text-[#6A6A6A]">
                  <div className="flex items-center gap-2">
                    <StatusIcon status={row.hardwareErps.status} />
                    <span>{row.hardwareErps.text}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
