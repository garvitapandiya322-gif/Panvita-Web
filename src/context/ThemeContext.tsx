"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type ThemeId =
  | "electric-indigo"
  | "clean-canvas"
  | "imperial-sunset"
  | "deep-oceanic"
  | "cyber-mint";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  tagline: string;
  isDark: boolean;
  swatch: [string, string, string]; // [bgHex, accent1Hex, accent2Hex]
  bgHex: string;
  bgSecondaryHex: string;
  cardHex: string;
  cardBorderHex: string;
  card: string;
  border: string;
  textHeading: string;
  textMuted: string;
  gradientText: string;
  accentBtn: string;
  badge: string;
  glow: string;
  meshOpacity: string;
  heroMesh: string;
}

export const themes: Record<ThemeId, ThemeConfig> = {
  "electric-indigo": {
    id: "electric-indigo",
    name: "Electric Indigo",
    tagline: "Signature Obsidian, Violet & Cyan",
    isDark: true,
    swatch: ["#080914", "#6366f1", "#06b6d4"],
    bgHex: "#080914",
    bgSecondaryHex: "#0f1226",
    cardHex: "rgba(16, 20, 43, 0.8)",
    cardBorderHex: "rgba(99, 102, 241, 0.28)",
    card: "bg-[#10142b]/80 backdrop-blur-xl",
    border: "border-indigo-900/40",
    textHeading: "text-white",
    textMuted: "text-slate-300",
    gradientText: "theme-gradient-text",
    accentBtn: "bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 hover:from-indigo-400 hover:to-cyan-300 text-white shadow-indigo-500/30",
    badge: "bg-indigo-950/80 border-indigo-500/40 text-indigo-300",
    glow: "rgba(99, 102, 241, 0.25)",
    meshOpacity: "opacity-75",
    heroMesh:
      "radial-gradient(at 15% 20%, rgba(99, 102, 241, 0.4) 0px, transparent 55%), radial-gradient(at 85% 15%, rgba(6, 182, 212, 0.35) 0px, transparent 50%), radial-gradient(at 50% 60%, rgba(168, 85, 247, 0.3) 0px, transparent 55%), radial-gradient(at 80% 85%, rgba(236, 72, 153, 0.22) 0px, transparent 50%)",
  },
  "clean-canvas": {
    id: "clean-canvas",
    name: "Clean Canvas",
    tagline: "Crisp High-Contrast Modern Light",
    isDark: false,
    swatch: ["#f8fafc", "#4f46e5", "#0284c7"],
    bgHex: "#f8fafc",
    bgSecondaryHex: "#ffffff",
    cardHex: "rgba(255, 255, 255, 0.95)",
    cardBorderHex: "rgba(203, 213, 225, 0.85)",
    card: "bg-white/95 backdrop-blur-xl shadow-xl shadow-slate-200/80",
    border: "border-slate-300/90",
    textHeading: "text-slate-900",
    textMuted: "text-slate-600",
    gradientText: "theme-gradient-text",
    accentBtn: "bg-[#4f46e5] hover:bg-[#4338ca] text-white shadow-indigo-500/25",
    badge: "bg-white border-indigo-300 text-indigo-800 shadow-sm",
    glow: "rgba(79, 70, 229, 0.15)",
    meshOpacity: "opacity-45",
    heroMesh:
      "radial-gradient(at 15% 20%, rgba(99, 102, 241, 0.25) 0px, transparent 55%), radial-gradient(at 85% 15%, rgba(14, 165, 233, 0.22) 0px, transparent 50%), radial-gradient(at 50% 60%, rgba(236, 72, 153, 0.16) 0px, transparent 55%)",
  },
  "imperial-sunset": {
    id: "imperial-sunset",
    name: "Imperial Sunset",
    tagline: "Royal Wine with Coral, Saffron & Rose",
    isDark: true,
    swatch: ["#14071f", "#f43f5e", "#fb923c"],
    bgHex: "#14071f",
    bgSecondaryHex: "#220d33",
    cardHex: "rgba(35, 14, 53, 0.8)",
    cardBorderHex: "rgba(244, 63, 94, 0.32)",
    card: "bg-[#240e3b]/80 backdrop-blur-xl",
    border: "border-rose-900/40",
    textHeading: "text-stone-50",
    textMuted: "text-stone-300",
    gradientText: "theme-gradient-text",
    accentBtn: "bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-white shadow-rose-500/30",
    badge: "bg-rose-950/80 border-rose-500/40 text-rose-300",
    glow: "rgba(244, 63, 94, 0.28)",
    meshOpacity: "opacity-75",
    heroMesh:
      "radial-gradient(at 15% 25%, rgba(244, 63, 94, 0.42) 0px, transparent 55%), radial-gradient(at 85% 15%, rgba(251, 146, 60, 0.35) 0px, transparent 50%), radial-gradient(at 50% 65%, rgba(168, 85, 247, 0.3) 0px, transparent 55%)",
  },
  "deep-oceanic": {
    id: "deep-oceanic",
    name: "Deep Oceanic",
    tagline: "Midnight Marine Navy & Aquamarine",
    isDark: true,
    swatch: ["#031124", "#0ea5e9", "#14b8a6"],
    bgHex: "#031124",
    bgSecondaryHex: "#061a38",
    cardHex: "rgba(7, 34, 73, 0.8)",
    cardBorderHex: "rgba(14, 165, 233, 0.32)",
    card: "bg-[#072249]/80 backdrop-blur-xl",
    border: "border-cyan-900/40",
    textHeading: "text-sky-50",
    textMuted: "text-sky-200/85",
    gradientText: "theme-gradient-text",
    accentBtn: "bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-400 hover:from-sky-300 hover:to-teal-300 text-slate-950 shadow-sky-500/30 font-semibold",
    badge: "bg-sky-950/80 border-sky-500/40 text-sky-300",
    glow: "rgba(14, 165, 233, 0.28)",
    meshOpacity: "opacity-75",
    heroMesh:
      "radial-gradient(at 15% 20%, rgba(14, 165, 233, 0.42) 0px, transparent 55%), radial-gradient(at 85% 20%, rgba(20, 184, 166, 0.35) 0px, transparent 50%), radial-gradient(at 50% 60%, rgba(56, 189, 248, 0.3) 0px, transparent 55%)",
  },
  "cyber-mint": {
    id: "cyber-mint",
    name: "Cyber Mint",
    tagline: "Deep Forest Jade & Neon Emerald",
    isDark: true,
    swatch: ["#02140d", "#10b981", "#22d3ee"],
    bgHex: "#02140d",
    bgSecondaryHex: "#052418",
    cardHex: "rgba(7, 51, 33, 0.8)",
    cardBorderHex: "rgba(16, 185, 129, 0.32)",
    card: "bg-[#073322]/80 backdrop-blur-xl",
    border: "border-emerald-900/40",
    textHeading: "text-slate-100",
    textMuted: "text-emerald-100/80",
    gradientText: "theme-gradient-text",
    accentBtn: "bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 shadow-emerald-500/30 font-semibold",
    badge: "bg-emerald-950/80 border-emerald-500/40 text-emerald-300",
    glow: "rgba(16, 185, 129, 0.28)",
    meshOpacity: "opacity-75",
    heroMesh:
      "radial-gradient(at 15% 20%, rgba(16, 185, 129, 0.42) 0px, transparent 55%), radial-gradient(at 85% 15%, rgba(34, 211, 238, 0.35) 0px, transparent 50%), radial-gradient(at 50% 60%, rgba(20, 184, 166, 0.3) 0px, transparent 55%)",
  },
};

interface ThemeContextType {
  currentTheme: ThemeConfig;
  setThemeId: (id: ThemeId) => void;
  themesList: ThemeConfig[];
}

const ThemeContext = createContext<ThemeContextType>({
  currentTheme: themes["electric-indigo"],
  setThemeId: () => {},
  themesList: Object.values(themes),
});

function applyThemeToDOM(theme: ThemeConfig) {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  const body = document.body;

  // Set data-theme attribute
  root.setAttribute("data-theme", theme.id);

  // Set explicit background color directly on root & body
  root.style.backgroundColor = theme.bgHex;
  if (body) {
    body.style.backgroundColor = theme.bgHex;
    body.style.color = theme.isDark ? "#f8fafc" : "#0f172a";
  }

  // Update CSS custom properties
  root.style.setProperty("--bg-base", theme.bgHex);
  root.style.setProperty("--bg-secondary", theme.bgSecondaryHex);
  root.style.setProperty("--card-bg", theme.cardHex);
  root.style.setProperty("--card-border", theme.cardBorderHex);
  root.style.setProperty("--glow-color", theme.glow);
  root.style.setProperty("--accent-1", theme.swatch[1]);
  root.style.setProperty("--accent-2", theme.swatch[2]);

  if (theme.isDark) {
    root.classList.add("dark");
    root.classList.remove("light");
    root.style.colorScheme = "dark";
    root.style.setProperty("--text-main", "#f8fafc");
    root.style.setProperty("--text-muted", "#94a3b8");
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
    root.style.colorScheme = "light";
    root.style.setProperty("--text-main", "#0f172a");
    root.style.setProperty("--text-muted", "#475569");
  }
}

const THEME_CHANGE_EVENT = "panvita-theme-change";

function subscribeToTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

function getClientThemeSnapshot(): ThemeId {
  try {
    const saved = localStorage.getItem("panvita-theme") as ThemeId | null;
    if (saved && themes[saved]) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return "electric-indigo";
}

function getServerThemeSnapshot(): ThemeId {
  return "electric-indigo";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const themeId = useSyncExternalStore(
    subscribeToTheme,
    getClientThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    applyThemeToDOM(themes[themeId]);
  }, [themeId]);

  const setThemeId = (id: ThemeId) => {
    if (!themes[id]) return;
    localStorage.setItem("panvita-theme", id);
    applyThemeToDOM(themes[id]);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  return (
    <ThemeContext.Provider
      value={{
        currentTheme: themes[themeId],
        setThemeId,
        themesList: Object.values(themes),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
