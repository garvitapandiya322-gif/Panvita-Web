"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { allProductNamesForSelect, type InquiryTrack } from "@/data/portfolio";

interface EnquirySectionProps {
  selectedInterest: string;
  selectedTrack: InquiryTrack;
  onChangeTrack: (track: InquiryTrack) => void;
  onChangeInterest: (interest: string) => void;
}

export function EnquirySection({
  selectedInterest,
  selectedTrack,
  onChangeTrack,
  onChangeInterest,
}: EnquirySectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    `[Panvita Labs Enquiry] ${selectedInterest || "Project / Product Inquiry"}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nOrganization: ${organization}\nTrack: ${selectedTrack}\nFocus: ${selectedInterest}\n\nDetails:\n${notes}`
  );

  return (
    <section
      id="enquire"
      className="scroll-mt-24 py-20 sm:py-24 bg-[#F7F7F7] border-t border-[#EBEBEB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#E03E52]">
                Product Demos &amp; Custom Engineering
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222222] mt-1">
                Enquire about a product or new service
              </h2>
              <p className="text-base text-[#6A6A6A] mt-3 leading-relaxed">
                Whether you want to deploy SlatePulse School ERP at your institution, pilot a
                pipeline venture, or hire Panvita Labs to build a custom platform, share your scope
                here.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#EBEBEB] p-6 space-y-4">
              <div className="text-sm font-bold text-[#222222]">What happens after you enquire</div>
              <ul className="space-y-3 text-sm text-[#6A6A6A]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#222222]">Live Product Walkthrough:</strong> 10–20 min
                    demo tailored to your roles, workflow, or accounting setup.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#222222]">Technical Scoping for Custom Builds:</strong>{" "}
                    Clear architecture proposal, timeline, and milestone pricing.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#222222]">Pilot &amp; Co-Build Access:</strong> Early
                    deployment slots for our 7 upcoming Bharat products.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#DDDDDD] shadow-airbnb-card p-6 sm:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Track Selector */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#222222] mb-2">
                      I am enquiring about
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {(
                        [
                          { id: "product", label: "Existing Product Demo" },
                          { id: "service", label: "New Custom Service" },
                          { id: "pipeline", label: "Pipeline Pilot / Co-Build" },
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          aria-pressed={selectedTrack === t.id}
                          onClick={() => onChangeTrack(t.id)}
                          className={cn(
                            "px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors text-center",
                            selectedTrack === t.id
                              ? "bg-[#222222] text-white border-[#222222]"
                              : "bg-white text-[#222222] border-[#DDDDDD] hover:border-[#222222]"
                          )}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Product / Service Select */}
                  <div>
                    <label
                      htmlFor="enquiry-focus"
                      className="block text-xs font-semibold text-[#222222] mb-1.5"
                    >
                      Product or Service Focus
                    </label>
                    <select
                      id="enquiry-focus"
                      value={selectedInterest}
                      onChange={(e) => onChangeInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] focus:outline-none focus:border-[#222222]"
                    >
                      {allProductNamesForSelect.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Contact Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold text-[#222222] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="enquiry-name"
                        required
                        autoComplete="name"
                        type="text"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold text-[#222222] mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="enquiry-email"
                        required
                        autoComplete="email"
                        type="email"
                        placeholder="you@organization.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold text-[#222222] mb-1.5"
                      >
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="enquiry-phone"
                        autoComplete="tel"
                        type="tel"
                        placeholder="+91 98XXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-org"
                        className="block text-xs font-semibold text-[#222222] mb-1.5"
                      >
                        School / Company Name
                      </label>
                      <input
                        id="enquiry-org"
                        autoComplete="organization"
                        type="text"
                        placeholder="E.g., St. Paul's Academy or Acme Corp"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="block text-xs font-semibold text-[#222222] mb-1.5"
                    >
                      Project Scope or Requirements
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={3}
                      required
                      placeholder="Tell us about your school size, target launch timeline, or custom software requirements..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors shadow-sm"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Enquiry</span>
                    </button>

                    <a
                      href={`mailto:hello@panvitalabs.com?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl border border-[#DDDDDD] bg-white hover:bg-[#F7F7F7] text-[#222222] text-sm font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email Directly</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#008A05]/10 text-[#008A05] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#222222]">Enquiry logged</h3>
                  <p className="text-sm text-[#6A6A6A] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#222222]">{name}</strong>. We&apos;ve
                    captured your inquiry for{" "}
                    <strong className="text-[#222222]">{selectedInterest}</strong>. You can also
                    send a direct copy to our inbox below.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`mailto:hello@panvitalabs.com?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-xs font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setNotes("");
                      }}
                      className="px-5 py-2.5 rounded-full border border-[#DDDDDD] bg-white hover:bg-[#F7F7F7] text-xs font-semibold text-[#222222] transition-colors"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
