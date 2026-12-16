import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/seo/JsonLd";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://panvitalabs.com"),
  title: {
    default: "PanVita Labs — Software Built for the Rhythm of Regional India",
    template: "%s | PanVita Labs",
  },
  description:
    "PanVita Labs is a product venture studio & custom engineering partner building SlatePulse School ERP, Samaaj Connect, EVdekho, DineFlow Menu OS, DocuChat Studio, and 7 upcoming Bharat products.",
  applicationName: "PanVita Labs",
  authors: [
    { name: "PanVita Labs Studio", url: "https://panvitalabs.com" },
  ],
  generator: "Next.js",
  keywords: [
    "PanVita Labs",
    "Venture Studio India",
    "Regional India Tech",
    "Samaaj Connect",
    "SlatePulse School ERP",
    "SlatePulse by PanVita Labs",
    "City OS",
    "K-12 School ERP India",
    "Tally Prime XML School ERP",
    "Zero-Login WhatsApp School ERP",
    "EVdekho",
    "DineFlow Menu OS",
    "DocuChat Studio",
    "Custom SaaS Development India",
  ],
  creator: "PanVita Labs Team",
  publisher: "PanVita Labs",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "PanVita Labs — Software Built for the Rhythm of Regional India",
    description:
      "Product venture studio & custom engineering partner: 5 shipped platforms (SlatePulse School ERP, Samaaj Connect, EVdekho, DineFlow, DocuChat), 7 pipeline products, and 7 delivery services including custom AI agents.",
    url: "https://panvitalabs.com",
    siteName: "PanVita Labs",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "PanVita Labs — Software for Regional India",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PanVita Labs — Software Built for the Rhythm of Regional India",
    description:
      "Venture studio building SlatePulse School ERP, Samaaj Connect, and City OS for Tier-2 and Tier-3 Indian cities.",
    creator: "@PanVitaLabs",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <JsonLd />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} bg-white text-[#222222] font-sans antialiased min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
