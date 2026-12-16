import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Panvita Labs — Software Built for the Rhythm of Regional India";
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
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              backgroundColor: "#E03E52",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: "18px",
              fontWeight: 800,
            }}
          >
            PV
          </div>
          <span
            style={{
              fontSize: "30px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#222222",
            }}
          >
            Panvita Labs
          </span>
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
