"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { allProductNamesForSelect, type InquiryTrack } from "@/data/portfolio";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";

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
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          organization,
          track: selectedTrack,
          interest: selectedInterest,
          notes,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        referenceId?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Could not submit your enquiry. Please try WhatsApp or Email.");
      } else {
        setReferenceId(data.referenceId ?? "PV-CONFIRMED");
      }
    } catch {
      setErrorMsg("Network error submitting enquiry. You can message us directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappMessage = `Hi PanVita Labs, I am ${name || "reaching out"} (${
    organization || "Organization"
  }) regarding ${selectedInterest || "your products/services"}. ${notes ? `Details: ${notes}` : ""}`.trim();

  const mailtoHref = buildMailtoUrl(
    `[PanVita Labs Enquiry] ${selectedInterest || "Product / Service Inquiry"}`,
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
                Custom Engineering &amp; Product Demos
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222222] mt-1">
                Tell us what you want to build—or pick a ready product
              </h2>
              <p className="text-base text-[#6A6A6A] mt-3 leading-relaxed">
                Commission a custom web app, mobile platform, or AI agent tailored to your
                business, deploy any of our 5 shipped platforms, or partner early on a pipeline
                product.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#EBEBEB] p-6 space-y-4">
              <div className="text-sm font-bold text-[#222222]">Zero-risk ways to start</div>
              <ul className="space-y-3 text-sm text-[#6A6A6A]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#222222]">Custom Software &amp; AI Agents:</strong>{" "}
                    Start with a focused 2-Week Prototype Sprint before committing to a full build.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#222222]">Ready-to-Use Products:</strong> Live
                    walkthroughs for SlatePulse, Samaaj Connect, EVdekho, DineFlow, and DocuChat
                    (plus 30-day school pilots).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#008A05] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#222222]">Instant WhatsApp Response:</strong> Prefer
                    chatting directly? Reach our engineering team on WhatsApp anytime.
                  </span>
                </li>
              </ul>

              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#008A05] hover:bg-[#007304] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#DDDDDD] shadow-airbnb-card p-6 sm:p-8">
              {!referenceId ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#222222] mb-2">
                      I am enquiring about
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {(
                        [
                          { id: "service", label: "Custom Build / AI Agent" },
                          { id: "product", label: "Shipped Product Demo" },
                          { id: "pipeline", label: "Pipeline Co-Build" },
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
                        Phone / WhatsApp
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
                      Project Scope or School Size
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={3}
                      required
                      placeholder="Share your student count, target launch date, or custom build goals..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-semibold text-[#E03E52]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#E03E52] hover:bg-[#C83246] disabled:opacity-60 text-white text-sm font-semibold transition-colors shadow-sm"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
                    </button>

                    <a
                      href={mailtoHref}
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
                  <div className="text-xs font-mono text-[#6A6A6A]">Ref: {referenceId}</div>
                  <h3 className="text-xl font-bold text-[#222222]">Enquiry received</h3>
                  <p className="text-sm text-[#6A6A6A] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#222222]">{name}</strong>. Your request
                    for <strong className="text-[#222222]">{selectedInterest}</strong> has been
                    recorded. Need a faster walkthrough? Message us on WhatsApp now.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#008A05] hover:bg-[#007304] text-white text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReferenceId(null);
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
