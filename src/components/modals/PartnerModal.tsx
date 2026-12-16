"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, Send, CheckCircle2, Building, Mail, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { allProductNamesForSelect, type InquiryTrack } from "@/data/portfolio";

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
    organization: "",
    message: defaultMessage,
  });
  const [submitted, setSubmitted] = useState(false);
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

  // Fallback light-dismiss when native closedby="any" is unsupported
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: "", email: "", organization: "", message: "" });
    onClose();
  };

  const mailtoSubject = encodeURIComponent(`[Panvita Labs] ${interest}`);
  const mailtoBody = encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${formData.organization}\nTrack: ${track}\nFocus: ${interest}\n\nDetails:\n${formData.message}`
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

      {!submitted ? (
        <div>
          <p className="text-xs font-semibold text-[#E03E52] mb-1.5">
            Product Demo &amp; Custom Build Enquiry
          </p>

          <h1 id="partner-modal-title" className="text-2xl font-bold text-[#222222] mb-2">
            Start a project or book a demo
          </h1>
          <p className="text-sm text-[#6A6A6A] mb-5 leading-relaxed">
            Enquire about deploying one of our shipped platforms, piloting a pipeline venture, or
            commissioning a custom build.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Track Selector */}
            <div>
              <span className="block text-xs font-semibold text-[#222222] mb-2">
                Enquiry type
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "product", label: "Product Demo" },
                    { id: "service", label: "Custom Service" },
                    { id: "pipeline", label: "Pipeline Pilot" },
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

            {/* Product / Service Select */}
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

            {/* Name & Email */}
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

            {/* Organization */}
            <div>
              <label htmlFor="partner-org" className="block text-xs font-semibold text-[#222222] mb-1">
                School / Company / Organization
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-[#6A6A6A] absolute left-3 top-3" />
                <input
                  id="partner-org"
                  autoComplete="organization"
                  type="text"
                  placeholder="E.g., St. Paul's Academy or Acme Ventures"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#DDDDDD] bg-white text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#222222]"
                />
              </div>
            </div>

            {/* Message */}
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

            {/* Submit CTA */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#E03E52] hover:bg-[#C83246] text-white text-sm font-semibold transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E03E52]"
            >
              <Send className="w-4 h-4" />
              <span>Submit Enquiry</span>
            </button>
          </form>
        </div>
      ) : (
        <div className="py-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#008A05]/10 text-[#008A05] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h1 id="partner-modal-title" className="text-xl font-bold text-[#222222]">
            Enquiry received
          </h1>
          <p className="text-sm text-[#6A6A6A] max-w-sm mx-auto leading-relaxed">
            Thank you, <strong className="text-[#222222]">{formData.name || "Partner"}</strong>.
            Your request for <strong className="text-[#222222]">{interest}</strong> is logged.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={`mailto:hello@panvitalabs.com?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#E03E52] hover:bg-[#C83246] text-white text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send Copy via Email</span>
            </a>

            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 rounded-full text-xs font-semibold border border-[#DDDDDD] bg-white hover:bg-[#F7F7F7] text-[#222222] transition-colors"
            >
              Close window
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
