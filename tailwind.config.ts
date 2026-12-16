import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FFFFFF",
        surface: "#F7F7F7",
        ink: {
          DEFAULT: "#222222",
          muted: "#6A6A6A",
          subtle: "#717171",
        },
        line: {
          DEFAULT: "#EBEBEB",
          strong: "#DDDDDD",
        },
        brand: {
          coral: "#E03E52",
          "coral-hover": "#C83246",
          green: "#008A05",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-jakarta)",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "var(--font-jetbrains-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        "airbnb-pill": "0 1px 2px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.05)",
        "airbnb-card": "0 6px 16px rgba(0, 0, 0, 0.12)",
        "airbnb-soft": "0 2px 10px rgba(0, 0, 0, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
