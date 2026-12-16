"use client";

import React, { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/context/ThemeContext";

interface FeatureItem {
  tag: string;
  headline: string;
  product: string;
}

const features: FeatureItem[] = [
  {
    tag: "Culture & Kinship",
    headline: "Multi-Generational Family Kinship Trees & Verified Clan Registries",
    product: "Samaaj Connect",
  },
  {
    tag: "K-12 School OS • Ready to Sell",
    headline: "15s Voice/Text LecturePulse Logs, 60s Auto-Proxy & Tally Prime XML",
    product: "SlatePulse ERP",
  },
  {
    tag: "Zero-Login Guardian Trust",
    headline: "HMAC-Signed WhatsApp Magic Links for Fees, Alerts & NEP Progress Cards",
    product: "SlatePulse ERP",
  },
  {
    tag: "Civic Infrastructure",
    headline: "Conversational Citizen Grievance Reporting with Instant Ward Routing",
    product: "City OS",
  },
  {
    tag: "Vernacular Speech AI",
    headline: "Native Dialect Understanding Across Hindi, Bhojpuri, Marwari & Hinglish",
    product: "PanVita Platform",
  },
  {
    tag: "Zero-App Download",
    headline: "Sub-2s Lightweight Mobile Web Designed for Budget Smartphones",
    product: "Universal Access",
  },
  {
    tag: "Community Trust",
    headline: "Zero Digital Training Needed — Built for Everyday Regional Habits",
    product: "Grassroots First",
  },
];

export function RotatingTopTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const { currentTheme } = useTheme();

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % features.length);
        setIsFading(false);
      }, 300);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const currentFeature = features[currentIndex];

  return (
    <div
      className="w-full border-b backdrop-blur-md py-2 px-4 relative z-50 text-xs transition-colors duration-300"
      style={{
        backgroundColor: currentTheme.isDark ? currentTheme.bgSecondaryHex : "#ffffff",
        borderColor: currentTheme.isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Badge */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="relative flex h-2 w-2">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ backgroundColor: currentTheme.swatch[1] }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ backgroundColor: currentTheme.swatch[1] }}
            />
          </span>
          <span
            className="hidden sm:inline font-mono uppercase tracking-wider text-[11px] font-semibold"
            style={{ color: currentTheme.swatch[1] }}
          >
            Live Capabilities
          </span>
          <span className={cn("hidden sm:inline opacity-30", currentTheme.textMuted)}>|</span>
        </div>

        {/* Center Rotating Line */}
        <div className="flex-1 overflow-hidden">
          <div
            className={cn(
              "flex items-center justify-center sm:justify-start gap-2.5 transition-all duration-300 transform",
              isFading
                ? "-translate-y-2 opacity-0"
                : "translate-y-0 opacity-100"
            )}
          >
            <span
              className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-semibold border shrink-0 transition-colors"
              style={{
                backgroundColor: `${currentTheme.swatch[1]}18`,
                borderColor: `${currentTheme.swatch[1]}40`,
                color: currentTheme.swatch[1],
              }}
            >
              {currentFeature.tag}
            </span>

            <span
              className={cn(
                "font-medium truncate text-xs sm:text-sm",
                currentTheme.isDark ? "text-slate-100" : "text-slate-900"
              )}
            >
              {currentFeature.headline}
            </span>

            <span className={cn("hidden md:inline-flex items-center gap-1 text-[11px] shrink-0 font-mono", currentTheme.textMuted)}>
              <span>via</span>
              <span className="font-semibold" style={{ color: currentTheme.swatch[1] }}>
                {currentFeature.product}
              </span>
            </span>
          </div>
        </div>

        {/* Right Indicator Dots */}
        <div className="hidden lg:flex items-center gap-1.5 shrink-0">
          {features.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsFading(true);
                setTimeout(() => {
                  setCurrentIndex(idx);
                  setIsFading(false);
                }, 150);
              }}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                currentIndex === idx
                  ? "w-5"
                  : "w-1.5 opacity-40 hover:opacity-80"
              )}
              style={{
                backgroundColor: currentIndex === idx ? currentTheme.swatch[1] : undefined,
                background: currentIndex === idx ? `linear-gradient(90deg, ${currentTheme.swatch[1]}, ${currentTheme.swatch[2]})` : undefined,
              }}
              aria-label={`Go to feature slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function RotatingHeroBadge() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const { currentTheme } = useTheme();

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % features.length);
        setIsFading(false);
      }, 2800);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const item = features[currentIndex];

  return (
    <div
      className="inline-flex items-center gap-2 sm:gap-3 px-4 py-2 rounded-full border text-xs sm:text-sm shadow-xl backdrop-blur-md mb-8 transition-all"
      style={{
        backgroundColor: currentTheme.isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.04)",
        borderColor: currentTheme.isDark ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.1)",
      }}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span
          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
          style={{ backgroundColor: currentTheme.swatch[1] }}
        />
        <span
          className="relative inline-flex rounded-full h-2 w-2"
          style={{ backgroundColor: currentTheme.swatch[1] }}
        />
      </span>

      <span className={cn("text-[11px] font-mono uppercase tracking-wider shrink-0 font-medium", currentTheme.textMuted)}>
        Platform Feature:
      </span>

      <div className="overflow-hidden min-w-[200px] sm:min-w-[320px] text-left">
        <span
          className={cn(
            "inline-block font-semibold transition-all duration-300 transform",
            isFading ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
          )}
          style={{ color: currentTheme.swatch[1] }}
        >
          {item.headline}
        </span>
      </div>

      <span
        className={cn(
          "hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono shrink-0 border",
          currentTheme.isDark
            ? "text-slate-300 bg-white/5 border-white/10"
            : "text-slate-700 bg-black/5 border-black/10"
        )}
      >
        {item.product}
      </span>
    </div>
  );
}

export function ChangingHeadlineTicker() {
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const { currentTheme } = useTheme();

  const headlinePhrases = [
    "Multi-Generational Kinship Networks",
    "AI-Assisted K–12 School ERP & Tally Sync",
    "Zero-Login WhatsApp Guardian Links",
    "Conversational Municipal Grievance Routing",
    "Vernacular Speech AI in Local Dialects",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % headlinePhrases.length);
        setFading(false);
      }, 250);
    }, 2900);

    return () => clearInterval(timer);
  }, [headlinePhrases.length]);

  return (
    <div className={cn("mt-4 flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base md:text-lg font-medium", currentTheme.textMuted)}>
      <span>Powering regional transformation with</span>
      <span
        className={cn(
          "inline-flex items-center gap-2 px-3.5 py-1 rounded-xl border font-semibold transition-all duration-300 shadow-sm",
          fading ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
        )}
        style={{
          backgroundColor: currentTheme.isDark ? "rgba(255, 255, 255, 0.08)" : "#ffffff",
          borderColor: `${currentTheme.swatch[1]}40`,
        }}
      >
        <Sparkles className="w-4 h-4 shrink-0" style={{ color: currentTheme.swatch[1] }} />
        <span
          className="font-bold tracking-tight inline-block"
          style={{
            background: `linear-gradient(135deg, ${currentTheme.swatch[1]} 0%, ${currentTheme.swatch[2]} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: currentTheme.swatch[1],
          }}
        >
          {headlinePhrases[index]}
        </span>
      </span>
    </div>
  );
}
