import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "PanVita Labs — Software Built for the Rhythm of Regional India";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          padding: "76px",
          fontFamily: "sans-serif",
          color: "#222222",
          border: "1px solid #ebebeb",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            width="48"
            height="48"
            fill="none"
          >
            <rect width="64" height="64" rx="16" fill="#E03E52" />
            <path
              d="M16 45V25.5A10.5 10.5 0 0 1 26.5 15H37A10.5 10.5 0 0 1 46.8 21.73L40 28.53V25.5A3 3 0 0 0 37 22.5H26.5A2.5 2.5 0 0 0 24 25V45A4 4 0 0 1 16 45Z"
              fill="#FFFFFF"
            />
            <path
              d="M27.5 32.2Q27.2 31.2 28.2 31.2H33.2Q34 31.2 34.3 32L36.5 39.2L41.3 32.9L47 27.2Q48.2 26 47.5 27.6L38.5 47Q35.6 51 32.8 47L27.5 32.2Z"
              fill="#FFFFFF"
            />
          </svg>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "6px",
              fontSize: "32px",
              letterSpacing: "-0.025em",
            }}
          >
            <span style={{ fontWeight: 700, color: "#222222" }}>PanVita</span>
            <span style={{ fontWeight: 500, color: "#6A6A6A" }}>Labs</span>
          </div>
          <span
            style={{
              marginLeft: "12px",
              padding: "6px 14px",
              borderRadius: "9999px",
              fontSize: "14px",
              fontWeight: 600,
              backgroundColor: "#F7F7F7",
              color: "#222222",
              border: "1px solid #DDDDDD",
            }}
          >
            Venture Studio
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#222222",
              maxWidth: "960px",
            }}
          >
            Software built for the rhythm of regional India
          </div>
          <p
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#6A6A6A",
              maxWidth: "860px",
              margin: 0,
            }}
          >
            12 Products &amp; Pipeline: SlatePulse School ERP, Samaaj Connect, EVdekho, DineFlow, DocuChat &amp; Custom Delivery.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #EBEBEB",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "20px", color: "#6A6A6A", fontSize: "18px" }}>
            <span>5 Shipped Platforms</span>
            <span>•</span>
            <span>7 Pipeline Ventures</span>
            <span>•</span>
            <span>Custom SaaS &amp; AI Delivery</span>
          </div>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#E03E52",
            }}
          >
            panvitalabs.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
