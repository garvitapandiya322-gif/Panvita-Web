"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/contact";

interface SchoolRoiCalculatorProps {
  onStartPilot?: (prefillMessage: string) => void;
}

export function SchoolRoiCalculator({ onStartPilot }: SchoolRoiCalculatorProps) {
  const [students, setStudents] = useState(450);
  const [teachers, setTeachers] = useState(24);

  // Operational benchmark estimates (~24 school days/month)
  const teacherHoursSaved = Math.round(teachers * 0.25 * 24); // ~15 mins/day per teacher
  const adminHoursSaved = Math.round((0.5 + students / 1000) * 24); // attendance + Tally + cover
  const totalMonthlyHours = teacherHoursSaved + adminHoursSaved;
  const whatsappUpdatesPerMonth = students * 6; // attendance, fee receipts, notices

  const recommendedTier =
    students <= 350 ? "Starter Campus (Up to 350 Students)" : students <= 900 ? "Growth School (350–900 Students)" : "Multi-Wing / Trust Plan (900+ Students)";

  const prefillText = `Hi PanVita Labs, we'd like to start a 30-day free pilot of SlatePulse School ERP for ~${students} students and ~${teachers} teachers (${recommendedTier}).`;

  return (
    <div className="rounded-3xl border border-[#DDDDDD] bg-white p-6 sm:p-8 shadow-airbnb-card">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Controls Column */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E03E52]">
              Interactive School Estimator
            </p>
            <h3 className="text-2xl font-bold text-[#222222] mt-1">
              Estimate hours saved &amp; pilot fit
            </h3>
            <p className="text-sm text-[#6A6A6A] mt-1">
              Adjust your school size to preview monthly staff hours saved and recommended rollout
              tier.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <label htmlFor="roi-students" className="font-semibold text-[#222222]">
                  Total Students Enrolled
                </label>
                <span className="font-bold text-[#E03E52] tabular-nums">{students} students</span>
              </div>
              <input
                id="roi-students"
                type="range"
                min={100}
                max={2000}
                step={50}
                value={students}
                onChange={(e) => setStudents(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#6A6A6A] mt-1">
                <span>100</span>
                <span>1,000</span>
                <span>2,000+</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <label htmlFor="roi-teachers" className="font-semibold text-[#222222]">
                  Teachers &amp; Office Staff
                </label>
                <span className="font-bold text-[#E03E52] tabular-nums">{teachers} staff</span>
              </div>
              <input
                id="roi-teachers"
                type="range"
                min={10}
                max={80}
                step={2}
                value={teachers}
                onChange={(e) => setTeachers(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#6A6A6A] mt-1">
                <span>10</span>
                <span>45</span>
                <span>80+</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-[#6A6A6A]">
            * Estimates based on 24 school days/month across roll call, 15s lesson logging,
            substitute assignment, and fee/Tally reconciliation.
          </p>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-6 rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DDDDDD]">
            <div>
              <div className="text-xs font-semibold text-[#6A6A6A]">Recommended Rollout</div>
              <div className="text-base font-bold text-[#222222] mt-0.5">{recommendedTier}</div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#008A05]/10 text-[#008A05] text-xs font-bold whitespace-nowrap">
              30-Day Free Pilot
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white border border-[#EBEBEB] p-4">
              <div className="flex items-center gap-1.5 text-xs text-[#6A6A6A]">
                <Clock className="w-3.5 h-3.5 text-[#E03E52]" aria-hidden="true" />
                <span>Staff Time Saved</span>
              </div>
              <div className="text-2xl font-bold text-[#222222] mt-1 tabular-nums">
                ~{totalMonthlyHours} hrs/mo
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[#EBEBEB] p-4">
              <div className="flex items-center gap-1.5 text-xs text-[#6A6A6A]">
                <MessageCircle className="w-3.5 h-3.5 text-[#008A05]" aria-hidden="true" />
                <span>Zero-Login Updates</span>
              </div>
              <div className="text-2xl font-bold text-[#222222] mt-1 tabular-nums">
                {whatsappUpdatesPerMonth.toLocaleString("en-IN")}/mo
              </div>
            </div>
          </div>

          <ul className="space-y-1.5 text-xs text-[#222222]">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#008A05] shrink-0" />
              <span>1-Day Excel student roster import included free</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#008A05] shrink-0" />
              <span>Zero smartboard/RFID hardware or parent app download required</span>
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            {onStartPilot ? (
              <button
                type="button"
                onClick={() => onStartPilot(prefillText)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors"
              >
                <span>Start 30-Day Free Pilot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <Link
                href="/#enquire"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors"
              >
                <span>Start 30-Day Free Pilot</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}

            <a
              href={buildWhatsAppUrl(prefillText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#222222] bg-white hover:bg-[#F7F7F7] text-[#222222] text-sm font-semibold transition-colors"
            >
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
