"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, Send, CheckCircle2, Building, Mail, User, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { allProductNamesForSelect, type InquiryTrack } from "@/data/portfolio";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTrack?: InquiryTrack;
  defaultInterest?: string;
  defaultMessage?: string;
}

export function PartnerModal({
  isOpen,
  onClose,
  defaultTrack = "product",
  defaultInterest = allProductNamesForSelect[0],
  defaultMessage = "",
}: PartnerModalProps) {
  const [track, setTrack] = useState<InquiryTrack>(defaultTrack);
  const [interest, setInterest] = useState<string>(defaultInterest);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    message: defaultMessage,
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => {
        dialog.removeEventListener("close", handleClose);
      };
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          organization: formData.organization,
          track,
          interest,
          notes: formData.message,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        referenceId?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Could not submit request. Please try WhatsApp below.");
      } else {
        setReferenceId(data.referenceId ?? "PV-CONFIRMED");
      }
    } catch {
      setErrorMsg("Network error. Please use WhatsApp or Email below.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setReferenceId(null);
    setErrorMsg(null);
    setFormData({ name: "", email: "", phone: "", organization: "", message: "" });
    onClose();
  };

  const whatsappText = `Hi PanVita Labs, I am ${formData.name || "reaching out"} (${
    formData.organization || "Organization"
  }) regarding ${interest}. ${formData.message}`.trim();

  const mailtoHref = buildMailtoUrl(
    `[PanVita Labs] ${interest}`,
    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nOrganization: ${formData.organization}\nTrack: ${track}\nFocus: ${interest}\n\nDetails:\n${formData.message}`
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="partner-modal-title"
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-white border border-[#DDDDDD] shadow-airbnb-card p-6 sm:p-8 overflow-y-auto max-h-[90dvh] text-left text-[#222222]"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 p-2 rounded-full text-[#222222] hover:bg-[#F7F7F7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
        aria-label="Close dialog"
      >
        <X className="w-5 h-5" />
      </button>

      {!referenceId ? (
        <div>
          <p className="text-xs font-semibold text-[#E03E52] mb-1.5">
            30-Day School Pilot &amp; Custom Build Enquiry
          </p>

          <h1 id="partner-modal-title" className="text-2xl font-bold text-[#222222] mb-2">
            Start a project or book a demo
          </h1>
          <p className="text-sm text-[#6A6A6A] mb-5 leading-relaxed">
            Book a 10-minute walkthrough, start a 30-day free school pilot, or scope a 2-week
            custom prototype sprint.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <span className="block text-xs font-semibold text-[#222222] mb-2">
                Enquiry type
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "product", label: "Product Pilot" },
                    { id: "service", label: "Custom Sprint" },
                    { id: "pipeline", label: "Pipeline Access" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={track === t.id}
                    onClick={() => setTrack(t.id)}
                    className={cn(
                      "px-2.5 py-2 rounded-xl text-xs font-semibold border text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]",
                      track === t.id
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
              <label htmlFor="modal-interest" className="block text-xs font-semibold text-[#222222] mb-1">
                Product or Service
              </label>
              <select
                id="modal-interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] focus:outline-none focus:border-[#222222]"
              >
                {allProductNamesForSelect.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="partner-name" className="block text-xs font-semibold text-[#222222] mb-1">
                  Your Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#6A6A6A] absolute left-3 top-3" />
                  <input
                    id="partner-name"
                    required
                    autoFocus
                    autoComplete="name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="partner-email" className="block text-xs font-semibold text-[#222222] mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#6A6A6A] absolute left-3 top-3" />
                  <input
                    id="partner-email"
                    required
                    autoComplete="email"
                    type="email"
                    placeholder="you@organization.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="partner-phone" className="block text-xs font-semibold text-[#222222] mb-1">
                  WhatsApp / Phone
                </label>
                <input
                  id="partner-phone"
                  autoComplete="tel"
                  type="tel"
                  placeholder="+91 98XXXXXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                />
              </div>

              <div>
                <label htmlFor="partner-org" className="block text-xs font-semibold text-[#222222] mb-1">
                  School / Company
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-[#6A6A6A] absolute left-3 top-3" />
                  <input
                    id="partner-org"
                    autoComplete="organization"
                    type="text"
                    placeholder="Organization name"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="partner-message" className="block text-xs font-semibold text-[#222222] mb-1">
                Scope or Requirements
              </label>
              <textarea
                id="partner-message"
                rows={3}
                placeholder="Share your school size, product interest, or custom software requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full p-3 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-semibold text-[#E03E52]">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#E03E52] hover:bg-[#C83246] disabled:opacity-60 text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
              </button>

              <a
                href={buildWhatsAppUrl(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#008A05] hover:bg-[#007304] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      ) : (
        <div className="py-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#008A05]/10 text-[#008A05] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="text-xs font-mono text-[#6A6A6A]">Ref: {referenceId}</div>
          <h1 id="partner-modal-title" className="text-xl font-bold text-[#222222]">
            Enquiry received
          </h1>
          <p className="text-sm text-[#6A6A6A] max-w-sm mx-auto leading-relaxed">
            Thank you, <strong className="text-[#222222]">{formData.name || "Partner"}</strong>.
            Your request for <strong className="text-[#222222]">{interest}</strong> is logged.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <a
              href={buildWhatsAppUrl(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#008A05] hover:bg-[#007304] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#DDDDDD] bg-white hover:bg-[#F7F7F7] text-[#222222] text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email Copy</span>
            </a>

            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 rounded-full text-xs font-semibold border border-[#DDDDDD] bg-white hover:bg-[#F7F7F7] text-[#222222] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
