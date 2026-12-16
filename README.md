# Panvita Labs — Modern Venture Studio Landing Page

A production-grade, high-performance marketing landing page for **Panvita Labs**, an AI-first venture studio architecting the digital operating system for Tier-2 and Tier-3 India.

Built using **Next.js 14+ App Router**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

---

## 🎨 Design System & Aesthetic

- **Theme:** Warm Daylight Editorial (Airbnb-inspired sunlit clarity)
- **Color Palette:**
  - Canvas & Surfaces: Pure White (`#FFFFFF`) with Warm Stone (`#F7F7F7`) secondary bands and `#EBEBEB` hairline dividers
  - Typography Ink: Deep Charcoal (`#222222`) headings & primary text with Warm Slate (`#6A6A6A`) secondary copy
  - Brand Accents: Warm Vermilion Coral (`#E03E52`) primary actions and Grounded Trust Green (`#008A05`) commercial readiness indicators
- **Typography:** `Plus Jakarta Sans` for display and body copy, paired with `JetBrains Mono` strictly for technical identifiers (`/p/[token]`, `/verify/tc/[hash]`, RBAC roles).

---

## 🏛️ Brand Name Etymology (Word Meaning)

The name **Panvita** unites two fundamental root words:
- **Pan** (*Universal / Pan-regional*): Encompassing every district, tier, and community across Bharat.
- **Vita** (*Life / Vitality*): The vital life-force and economic engine of living regional ecosystems.

Together, **Panvita** stands for **"The Universal Life-Force & Operating System for Regional India"**.

---

## 🧱 Component Breakdown (Outcome-First Narrative)

1. **Sticky Glassmorphic Navigation Bar (`src/components/navigation/Navbar.tsx`)**:
   - Brand logo with gradient icon and tracking-wide typography.
   - Smooth desktop links for Ecosystem, Core Tech, Our Vision, and Founders.
   - Interactive "Partner With Us" high-contrast CTA button with modal trigger.
   - Mobile-responsive sliding navigation drawer.

2. **Hero Section (`src/components/sections/Hero.tsx`)**:
   - "Building for the Next 500M Users" pill badge with emerald pulse animation.
   - High-contrast gradient heading: *"Architecting the Digital OS for Regional India"*.
   - Punchy venture studio mission narrative and dual CTAs (*Explore Portfolio* & *Read Founder's Note*).
   - Studio Value Bar:
     - **3** Core Studio Products
     - **500M+** Addressable Bharat TAM
     - **< 350ms** Spoken Voice Response
     - **Zero** Software Training Needed
   - Focus telemetry ribbon: *Tier-2 & Tier-3 Bharat • WhatsApp & Voice-Native • < 6-Week Concept to Pilot*.

3. **Core Ecosystem Portfolio (`src/components/sections/PortfolioGrid.tsx`)**:
   - **Samaaj Connect** (*Culture & Kinship Trust*): Digitizing generational community trust. Transforms intricate Indian family lineages into verified, privacy-first digital records. Moats: *Multi-Gen Lineage Graph*, *Tamper-Proof Registry*, *Zero Data Leaks*.
   - **SlatePulse School ERP** (*K–12 School OS • Ready to Sell*): AI-assisted, multi-tenant K–12 school operating system built for Indian schools across Primary, Upper Primary, and Senior Secondary tiers. Features LecturePulse AI, Question Paper Studio, Principal Daily Digest & Overload Watchdog, offline-resilient roll call & gate/van handover, 60-second Auto-Proxy substitution, double-entry fee accounting with UPI intents, maker-checker concession locks, bank CSV UTR auto-matching, idempotent Tally Prime XML export, immutable fee audit trail, 1-Day Excel onboarding, CBSE/ICSE/State Board LOC & QR-verified TCs, and zero-login WhatsApp guardian magic links (`/p/[token]`). Moats: *Zero-Login /p/[token]*, *Tally Prime XML*, *60s Auto-Proxy*, *Offline-First Sync*.
   - **City OS** (*Civic Infrastructure & Local Trade*): Closing the civic feedback loop for small towns. Enables conversational citizen grievance reporting with instant automated ward dispatch. Moats: *Runs on Budget Phones*, *Instant Ward Routing*, *Public Accountability*.

4. **Studio Platform Section (`src/components/sections/CoreEngine.tsx`)**:
   - Focuses on the Studio's unfair advantages:
     1. **Vernacular AI Engine** (Native speech intelligence across Hindi, Bhojpuri, Marwari, Hinglish).
     2. **Zero-Friction Bharat Distribution** (WhatsApp-native, sub-2s low-bandwidth loading, elder-friendly).
     3. **Turnkey Venture Acceleration** (Clean spinoff cap tables, community trust networks, seed-to-scale playbooks).
   - Visual acceleration topology map illustrating the journey from everyday citizen habits to independent venture spinoffs.

5. **Story Section ("Founders' Note") (`src/components/sections/FoundersNote.tsx`)**:
   - Distinct, centered layout enclosed in a subtle glass border.
   - Deep conviction quote explaining the etymology and philosophy behind the Panvita name.
   - Attributed to the *Panvita Labs Founding Collective*.
   - 3-column vision pillars: *Cultural Depth*, *Voice Accessibility*, and *Civic Agency*.

6. **Interactive Partnership Modal (`src/components/modals/PartnerModal.tsx`)**:
   - Tailored inquiry workflow for Investors/LPs, School Administrators, Municipal Officials, and Venture Builders.

7. **Minimalist Semantic Footer (`src/components/navigation/Footer.tsx`)**:
   - 4-column structured link grid (Portfolio, Investors & LPs, Studio Platform, Legal & DPDP Act).
   - Low-opacity copyright notice and Bharat dedication.

---

## 🔍 SEO & Technical Architecture

- **Semantic HTML5:** `<header>`, `<nav>`, `<main>`, `<section>`, `<blockquote>`, `<footer>`.
- **Dynamic Structured Data (JSON-LD):**
  - `Organization` Schema (Panvita Labs)
  - `WebSite` Schema with SearchAction
  - `ItemList` of `SoftwareApplication` entries for Samaaj Connect, SlatePulse School ERP, and City OS.
- **Next.js Metadata Routes:**
  - `src/app/sitemap.ts` (`/sitemap.xml`)
  - `src/app/robots.ts` (`/robots.txt`)
  - `src/app/manifest.ts` (`/manifest.webmanifest`)
  - `src/app/opengraph-image.tsx` (Dynamic edge-rendered 1200x630 OG image)
  - `src/app/icon.svg` (Scalable brand favicon)

---

## 🚀 Getting Started

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```
