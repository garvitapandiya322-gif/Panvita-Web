"use client";

import React, { useState, useRef, useEffect } from "react";
import { Palette, Check, ChevronDown } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

export function ThemeSwitcher() {
  const { currentTheme, setThemeId, themesList } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border shadow-md",
          currentTheme.isDark
            ? "text-slate-200 hover:text-white"
            : "text-slate-800 hover:text-slate-950"
        )}
        style={{
          backgroundColor: currentTheme.isDark ? "rgba(255, 255, 255, 0.08)" : "#ffffff",
          borderColor: currentTheme.isDark ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.15)",
        }}
        aria-label="Switch aesthetic theme"
        aria-expanded={isOpen}
      >
        {/* Color Swatch Preview */}
        <div className="flex items-center -space-x-1">
          <span
            className="w-3.5 h-3.5 rounded-full border border-black/40 shadow-sm"
            style={{ backgroundColor: currentTheme.swatch[0] }}
          />
          <span
            className="w-3.5 h-3.5 rounded-full border border-black/40 shadow-sm"
            style={{ backgroundColor: currentTheme.swatch[1] }}
          />
          <span
            className="w-3.5 h-3.5 rounded-full border border-black/40 shadow-sm"
            style={{ backgroundColor: currentTheme.swatch[2] }}
          />
        </div>

        <span className="hidden sm:inline font-semibold">{currentTheme.name}</span>
        <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-200", isOpen && "rotate-180")} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl p-2.5 shadow-2xl border z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-2xl"
          style={{
            backgroundColor: currentTheme.isDark ? currentTheme.bgSecondaryHex : "#ffffff",
            borderColor: currentTheme.isDark ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.12)",
            color: currentTheme.isDark ? "#ffffff" : "#0f172a",
          }}
        >
          <div
            className="px-3 py-2 border-b mb-1.5 flex items-center justify-between"
            style={{
              borderColor: currentTheme.isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)",
            }}
          >
            <span
              className="text-[11px] font-mono uppercase tracking-wider font-semibold flex items-center gap-1.5"
              style={{ color: currentTheme.swatch[1] }}
            >
              <Palette className="w-3.5 h-3.5" /> Select Aesthetic Theme
            </span>
            <span className={cn("text-[10px] font-mono", currentTheme.textMuted)}>5 Styles</span>
          </div>

          <div className="space-y-1">
            {themesList.map((t) => {
              const isSelected = currentTheme.id === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setThemeId(t.id);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all duration-150 border",
                    isSelected
                      ? currentTheme.isDark
                        ? "bg-white/10 border-white/20 shadow-md"
                        : "bg-slate-100 border-slate-300 shadow-sm"
                      : currentTheme.isDark
                      ? "hover:bg-white/5 border-transparent"
                      : "hover:bg-slate-50 border-transparent"
                  )}
                >
                  <div className="flex items-center gap-3">
                    {/* Swatch Trio */}
                    <div className="flex items-center -space-x-1 shrink-0">
                      <span
                        className="w-4 h-4 rounded-full border border-black/30 shadow-sm"
                        style={{ backgroundColor: t.swatch[0] }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-black/30 shadow-sm"
                        style={{ backgroundColor: t.swatch[1] }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-black/30 shadow-sm"
                        style={{ backgroundColor: t.swatch[2] }}
                      />
                    </div>

                    <div>
                      <div className="text-xs font-bold leading-tight flex items-center gap-1.5">
                        <span>{t.name}</span>
                        {!t.isDark && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-blue-100 text-blue-700 border border-blue-200">
                            Light
                          </span>
                        )}
                      </div>
                      <div className={cn("text-[11px] font-normal mt-0.5", currentTheme.textMuted)}>
                        {t.tagline}
                      </div>
                    </div>
                  </div>

                  {isSelected && (
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${currentTheme.swatch[1]}25`,
                        color: currentTheme.swatch[1],
                      }}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function FloatingThemeWidget() {
  const { currentTheme, setThemeId, themesList } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div
        className="flex items-center gap-2 p-1.5 rounded-full border backdrop-blur-2xl shadow-2xl transition-all duration-300"
        style={{
          backgroundColor: currentTheme.isDark ? `${currentTheme.bgSecondaryHex}F2` : "rgba(255, 255, 255, 0.95)",
          borderColor: currentTheme.isDark ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.12)",
        }}
      >
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
            currentTheme.isDark
              ? "bg-white/10 text-white hover:bg-white/20"
              : "bg-slate-100 text-slate-900 hover:bg-slate-200"
          )}
        >
          <Palette className="w-3.5 h-3.5" style={{ color: currentTheme.swatch[1] }} />
          <span className="hidden sm:inline">Theme</span>
        </button>

        {/* Quick Swatch Pills */}
        <div className="flex items-center gap-1.5 px-1">
          {themesList.map((t) => {
            const isSelected = currentTheme.id === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setThemeId(t.id)}
                title={`${t.name}: ${t.tagline}`}
                className={cn(
                  "w-6 h-6 rounded-full transition-all duration-200 flex items-center justify-center p-0.5",
                  isSelected
                    ? "scale-125 shadow-lg ring-2"
                    : "opacity-60 hover:opacity-100 hover:scale-110"
                )}
                style={{
                  outlineColor: isSelected ? currentTheme.swatch[1] : undefined,
                  boxShadow: isSelected ? `0 0 10px ${t.swatch[1]}80` : undefined,
                }}
              >
                <div
                  className="w-full h-full rounded-full border border-black/40"
                  style={{
                    background: `linear-gradient(135deg, ${t.swatch[0]} 40%, ${t.swatch[1]} 100%)`,
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
