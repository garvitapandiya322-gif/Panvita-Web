import type { CarouselSlide } from "@/components/ui/ProductCarousel";

export type ProductStage =
  | "Ready to Sell"
  | "Live Product"
  | "Shipped Platform"
  | "Live SaaS"
  | "Shipped AI Tool"
  | "Ready for Pilot"
  | "Pilot Seeking"
  | "In Pipeline"
  | "Concept Stage";

export type ProductCategory =
  | "Education"
  | "Community & Civic"
  | "Commerce & Mobility"
  | "AI & Productivity"
  | "Health & Finance";

export type InquiryTrack = "product" | "service" | "pipeline";

export interface FlagshipProduct {
  id: "slatepulse-erp" | "samaaj-connect" | "evdekho" | "dineflow" | "docuchat";
  name: string;
  tagline: string;
  stage: ProductStage;
  category: ProductCategory;
  summary: string;
  problemSolved: string;
  slides: CarouselSlide[];
  highlights: string[];
  deliverables: string[];
  metricsLabel: string;
  ctaLabel: string;
}

export interface PipelineProduct {
  id: string;
  name: string;
  tagline: string;
  sector: string;
  category: ProductCategory;
  stage: ProductStage;
  rolloutWindow: string;
  summary: string;
  problemSolved: string;
  coreCapabilities: string[];
  modulesIncluded: string[];
  integrations: string[];
  targetBuyer: string;
  idealPilotPartner: string;
  pilotBenefits: string[];
  previewImage?: string;
}

export interface DeliveryService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  proofProject: string;
  timeline: string;
}

export const heroCarouselSlides: CarouselSlide[] = [
  {
    src: "/images/showcase/panvita-umbrella-spotlight.webp",
    alt: "PanVita Solutions architecture spotlight connecting custom client delivery with 12 vertical software platforms",
    label: "PanVita Solutions · Universal Systems & 12-Product Lab",
    caption: "Bespoke web, mobile, Tally/UPI & AI delivery powered by battle-tested architecture.",
    badge: "Custom Engineering + Lab",
  },
  {
    src: "/images/showcase/slatepulse/01-cover.webp",
    alt: "SlatePulse School ERP showcase showing Director Cockpit, Student 360 analytics, and mobile offline roll call",
    label: "SlatePulse School ERP · Multi-Tenant SaaS & Tally",
    caption: "30 Postgres RLS models, 7 role portals, offline roll call & idempotent Tally XML.",
    badge: "Education SaaS",
  },
  {
    src: "/images/showcase/samaaj-connect/01-cover.webp",
    alt: "Samaaj Connect civic and kinship web and Android platform showcase cover",
    label: "Samaaj Connect · Civic, Kinship & Android APK",
    caption: "Interactive Vanshavali family trees, verified business bazaar & real-time Blood SOS.",
    badge: "Mobile & Community",
  },
  {
    src: "/images/showcase/evdekho/01-cover.webp",
    alt: "EVdekho India two-wheeler discovery and real-world range comparison portal showcase",
    label: "EVdekho · Decision Engine & TCO Math",
    caption: "Real-world range comparisons, state subsidies, and 5-year petrol vs. EV calculators.",
    badge: "Commerce & Mobility",
  },
  {
    src: "/images/dineflow-qr.jpg",
    alt: "Cafe table with QR stand and smartphone showing live restaurant menu",
    label: "DineFlow Menu OS · Instant QR Digital Menus",
    caption: "Scan-to-view restaurant menus with live price and availability updates.",
    badge: "Hospitality SaaS",
  },
];

export const flagshipProducts: FlagshipProduct[] = [
  {
    id: "slatepulse-erp",
    name: "SlatePulse School ERP",
    tagline: "Complete K–12 School Management, Fees & Parent WhatsApp Platform",
    stage: "Ready to Sell",
    category: "Education",
    summary:
      "An all-in-one operating system for Primary, Upper Primary, and Senior Secondary schools. Eliminates paper registers, stops fee leakage, exports directly to Tally, and connects parents over WhatsApp—without forcing them to download any app.",
    problemSolved:
      "Replaces messy WhatsApp groups, manual attendance registers, untracked fee waivers, and clunky software that parents and teachers refuse to use.",
    slides: [
      {
        src: "/images/showcase/slatepulse/01-cover.webp",
        alt: "SlatePulse School ERP Director Cockpit, Student 360 analytics, and offline mobile roll call overview",
        label: "1. SlatePulse School ERP — Complete Platform Overview",
        caption: "Director fee cashflow cockpit, 360° student records, and offline classroom attendance.",
        badge: "Live Platform 01 / 05",
      },
      {
        src: "/images/showcase/slatepulse/02-ecosystem.webp",
        alt: "SlatePulse MacBook Pro analytics dashboard alongside Android companion offline roll call",
        label: "2. Unified Web Command & Offline Mobile Field Ops",
        caption: "17 modules and 30 tenant-isolated models paired with an offline Android companion.",
        badge: "Web + Android PWA",
      },
      {
        src: "/images/showcase/slatepulse/03-capabilities.webp",
        alt: "Three-column SlatePulse capabilities bento showing LecturePulse AI, Fee Counter UPI ledgers, and RBAC Governance",
        label: "3. Quiet AI LecturePulse, Tally Finance & Role Security",
        caption: "15-second voice/photo lesson logs, approval-locked concessions, and double-entry ledgers.",
        badge: "AI + Finance Core",
      },
      {
        src: "/images/slatepulse-parent.jpg",
        alt: "Parent holding smartphone with verified fee receipt and student progress link",
        label: "4. Zero-Login Parent WhatsApp Magic Links",
        caption: "Parents pay fees via UPI, view attendance alerts, and download report cards—no app install.",
        badge: "Parent Experience",
      },
    ],
    highlights: [
      "Separate, secure portals for 7 school roles (Director, Principal, Accountant, Clerk, Teacher, Attendant & Admin)",
      "Works offline during weak school Wi-Fi and syncs attendance & bus handovers automatically",
      "One-click Tally-ready voucher export so your Chartered Accountant keeps their existing workflow",
      "Supports CBSE, ICSE & State Board exam lists plus QR-verified Transfer Certificates",
    ],
    deliverables: [
      "15-Second Voice & Photo Lesson Logs",
      "60-Second Auto-Substitute Assignment",
      "UPI Fee Receipts & Bank Statement Matching",
      "Zero-Login WhatsApp Parent Links",
    ],
    metricsLabel: "14 Core Modules · 1-Day Setup",
    ctaLabel: "Book a 10-Min School Demo",
  },
  {
    id: "samaaj-connect",
    name: "Samaaj Connect",
    tagline: "Digital Family Trees, Verified Member Directory & Local Business Hub",
    stage: "Live Product",
    category: "Community & Civic",
    summary:
      "Brings multi-generational families and regional communities onto one trusted web and Android platform—featuring interactive family trees, verified member registries, matrimony profiles, blood-donor directories, and local business listings.",
    problemSolved:
      "Replaces outdated printed community directories, scattered spreadsheet lists, and unverified group forwards with a private, searchable family network.",
    slides: [
      {
        src: "/images/showcase/samaaj-connect/01-cover.webp",
        alt: "Samaaj Connect civic and kinship web and Android OS platform overview cover",
        label: "1. Samaaj Connect — Civic & Kinship Platform Overview",
        caption: "Multi-tenant web and Capacitor Android app uniting feeds, Vanshavali lineage, and admin control.",
        badge: "Live Platform 02 / 05",
      },
      {
        src: "/images/showcase/samaaj-connect/02-desk-workspace.webp",
        alt: "Laptop and smartphone synchronized showing live community feed, stories, and Tithi Panchang",
        label: "2. Live Community Feed, Events & Mobile Sync",
        caption: "Real-time announcements, Tithi Panchang calendar, and bilingual Hindi/English stories.",
        badge: "Web + Mobile Sync",
      },
      {
        src: "/images/showcase/samaaj-connect/03-mobile-vanshavali.webp",
        alt: "Android smartphone showing interactive multi-generation Vanshavali family tree and Blood SOS notifications",
        label: "3. Pocket Vanshavali Lineage & Instant Alerts",
        caption: "Pinch-to-zoom 3+ generation family graphs, Rishta checks, and high-priority Blood SOS inbox.",
        badge: "Android Capacitor App",
      },
      {
        src: "/images/showcase/samaaj-connect/04-vivah-sos.webp",
        alt: "Tablet and smartphone showing Narvada Vivah matrimony directory alongside Blood SOS alert queue",
        label: "4. Screened Vivah Matrimony & Critical Blood SOS",
        caption: "Admin-verified lineage profiles with privacy shields alongside urgent donor routing.",
        badge: "Verified Trust",
      },
      {
        src: "/images/showcase/samaaj-connect/05-merchant-udhyog.webp",
        alt: "Udyog Business Bazaar merchant portal and mobile trade directory for community members",
        label: "5. Udyog Verified Local Business & Trade Directory",
        caption: "Searchable member-owned shops, professional listings, and direct WhatsApp merchant cards.",
        badge: "Local Commerce",
      },
      {
        src: "/images/showcase/samaaj-connect/06-admin-cockpit.webp",
        alt: "Narmada Samaj Command Cockpit showing RBAC telemetry, lineage verification queue, and Blood SOS dispatcher",
        label: "6. RBAC Governance Cockpit & Lineage Moderation",
        caption: "Committee approval queues, treasury tracking, and real-time community health telemetry.",
        badge: "Admin Telemetry",
      },
    ],
    highlights: [
      "Interactive multi-generation family tree explorer with privacy controls",
      "Admin moderation dashboard to verify new member families and business listings",
      "Built-in matrimony directory, emergency blood-donor search, and community announcements",
      "Available as a fast mobile web app and downloadable Android app",
    ],
    deliverables: [
      "Interactive Family Lineage Explorer",
      "Verified Local Business Directory",
      "Matrimony & Blood-Donor Network",
      "Android App & Admin Control Panel",
    ],
    metricsLabel: "Android + Web · Live Network",
    ctaLabel: "Enquire About Community App",
  },
  {
    id: "evdekho",
    name: "EVdekho",
    tagline: "Electric Vehicle Discovery, Real-World Range Tests & Comparison Portal",
    stage: "Shipped Platform",
    category: "Commerce & Mobility",
    summary:
      "Helps Indian buyers choose the right electric car or scooter with transparent side-by-side comparisons, real-world range test results, fuel-savings calculators, and city-by-city on-road guides.",
    problemSolved:
      "Cuts through confusing manufacturer range claims by giving everyday buyers honest comparisons, charging time estimates, and running-cost breakdowns.",
    slides: [
      {
        src: "/images/showcase/evdekho/01-cover.webp",
        alt: "EVdekho Decision Engine showcase cover highlighting 50 SSG SEO routes, EV models, and state subsidies",
        label: "1. EVdekho — India's Two-Wheeler Decision Engine",
        caption: "50 static SEO routes combining real-world range benchmarks, state subsidies, and TCO calculators.",
        badge: "Shipped Mobility Portal",
      },
      {
        src: "/images/showcase/evdekho/02-hero-finder.webp",
        alt: "Laptop displaying EVdekho showroom split hero and Quick EV Finder by budget and daily commute",
        label: "2. Showroom Split Hero & Instant EV Finder",
        caption: "Filter electric two-wheelers by on-road budget, daily commute km, and verified range.",
        badge: "Buyer Discovery",
      },
      {
        src: "/images/showcase/evdekho/03-match-wizard.webp",
        alt: "4-step EV Match Wizard ranking Rizta Z, River Indie, and Vida V2 Pro with 99/100 fit scores",
        label: "3. 30-Second Match Wizard & Fit Scoring",
        caption: "4 quick commute questions generate ranked EV recommendations with monthly petrol savings.",
        badge: "Interactive Match",
      },
      {
        src: "/images/showcase/evdekho/04-compare-verdict.webp",
        alt: "Side-by-side comparison of Ola S1 Pro Gen 2, Ather 450X, and TVS iQube ST with decision verdict",
        label: "4. Side-by-Side Comparison & Decision Verdict",
        caption: "Clear multi-model spec diffs paired with transparent cost-per-km and winner callouts.",
        badge: "Compare Engine",
      },
      {
        src: "/images/showcase/evdekho/05-tco-calculator.webp",
        alt: "Petrol vs EV 5-year total cost of ownership calculator showing net rupee savings breakdown",
        label: "5. 5-Year Petrol vs. EV Ownership Calculator",
        caption: "Interactive daily commute and electricity cost sliders revealing real 5-year net savings.",
        badge: "TCO Math Tool",
      },
      {
        src: "/images/showcase/evdekho/06-vehicle-trust.webp",
        alt: "Vehicle detail page showing real-world vs claimed range bar, owner log confidence, and full specs",
        label: "6. Verified Real-World Range & Owner Trust Specs",
        caption: "Transparent real-world vs. brochure range bars backed by owner telemetry confidence.",
        badge: "Trust Layer",
      },
    ],
    highlights: [
      "Dedicated city pages and local EV showroom & charging insights",
      "Interactive range-test benchmarks and petrol-vs-EV savings calculators",
      "Clean side-by-side spec comparator designed for quick mobile & desktop browsing",
      "Search-engine-ready structure built to capture organic buyer traffic",
    ],
    deliverables: [
      "Side-by-Side EV Comparator",
      "Range Test & Savings Calculators",
      "City-Wise EV Buying Guides",
      "Editorial Reviews & CMS Portal",
    ],
    metricsLabel: "Search-Ready · Interactive Tools",
    ctaLabel: "Build a Marketplace Like This",
  },
  {
    id: "dineflow",
    name: "DineFlow Menu OS",
    tagline: "Scan-to-View QR Digital Menus & Instant Kitchen Availability Control",
    stage: "Live SaaS",
    category: "Commerce & Mobility",
    summary:
      "Lets restaurants and cafes replace static paper or PDF menus with a fast mobile menu guests open by scanning a table QR code—while owners update prices, specials, and sold-out dishes from any phone or tablet.",
    problemSolved:
      "Stops guests from squinting at zoomed-out PDFs and saves restaurants from reprinting menus every time a price or seasonal dish changes.",
    slides: [
      {
        src: "/images/dineflow-qr.jpg",
        alt: "Cafe table with wooden QR stand and smartphone displaying DineFlow digital menu",
        label: "1. Instant QR Table Menu Experience",
        caption: "Diners scan the table stand to browse crisp dish photos, categories, and prices.",
        badge: "Guest Mobile View",
      },
      {
        src: "/images/dineflow-kitchen.jpg",
        alt: "Tablet on restaurant counter showing instant Available and Sold Out dish toggles",
        label: "2. One-Tap Dish & Price Management",
        caption: "Mark items sold out or publish chef specials live across every table in seconds.",
        badge: "Manager Tablet",
      },
    ],
    highlights: [
      "Zero app download for diners—opens instantly in any mobile browser via table QR",
      "Real-time dish availability toggles so waiters never apologize for sold-out items",
      "Clean category jump navigation with rich food photography and dietary tags",
      "Simple manager console to add dishes, seasonal combos, or price updates anytime",
    ],
    deliverables: [
      "QR-Ready Mobile Diner Menu",
      "Live Price & Sold-Out Controls",
      "Category & Chef Special Manager",
      "Multi-Table & Branch Support",
    ],
    metricsLabel: "Live Deployed · Instant Updates",
    ctaLabel: "Request Hospitality Demo",
  },
  {
    id: "docuchat",
    name: "DocuChat Studio",
    tagline: "AI Document Assistant & Print-Ready Executive Report Generator",
    stage: "Shipped AI Tool",
    category: "AI & Productivity",
    summary:
      "Turns lengthy policies, notes, and dense reports into clear answers and cleanly formatted executive summaries that teams can review on screen or export straight to print and PDF.",
    problemSolved:
      "Saves teams hours of manual copy-pasting and reformatting when converting raw AI research or long documents into client-ready briefs.",
    slides: [
      {
        src: "/images/docuchat-workspace.jpg",
        alt: "Laptop displaying two-pane AI Document Assistant alongside formatted printed report pages",
        label: "1. Side-by-Side Q&A & Report Builder",
        caption: "Ask questions on the left while generating clean, structured summaries on the right.",
        badge: "AI Workspace",
      },
    ],
    highlights: [
      "Two-pane workspace pairing conversational AI assistance with structured output",
      "Dedicated print-ready layout view for crisp PDF exports and client handouts",
      "Clean tables, checklists, and executive formatting out of the box",
      "Fast, distraction-free reading and editing experience",
    ],
    deliverables: [
      "Interactive AI Document Workspace",
      "Print & PDF-Ready Report Layout",
      "Structured Table & Brief Formatting",
      "Shareable Summary Exports",
    ],
    metricsLabel: "Print-Ready · AI Workspace",
    ctaLabel: "Enquire About AI Solutions",
  },
];

export const pipelineProducts: PipelineProduct[] = [
  {
    id: "city-os",
    name: "City OS",
    tagline: "Zero-Friction Citizen Grievance Routing & Civic Discovery Portal",
    sector: "Civic Services & Local Discovery",
    category: "Community & Civic",
    stage: "Ready for Pilot",
    rolloutWindow: "Pilot Ready · 2-Week Town Launch",
    previewImage: "/images/cityos-town.jpg",
    summary:
      "Lets town residents report street, water, or sanitation issues in plain language and automatically routes complaints to the right ward officer with SMS and WhatsApp progress tracking.",
    problemSolved:
      "Replaces unanswered municipal helplines and informal WhatsApp forwards with accountable ward-level SLAs and photo proof of closure.",
    coreCapabilities: [
      "Works smoothly on entry-level budget phones",
      "Automatic ward routing & 24-hour resolution tracking",
      "Local town business & utility directory",
    ],
    modulesIncluded: [
      "Conversational citizen issue intake (Hindi & English)",
      "Ward officer mobile dashboard with photo proof-of-fix",
      "24-hour escalation alerts for unresolved complaints",
      "Verified town emergency, utility & market directory",
    ],
    integrations: ["WhatsApp Updates", "SMS Alerts", "GPS / Pin-Code Routing", "Mobile Web PWA"],
    targetBuyer: "Municipal Councils & Smart Town Initiatives",
    idealPilotPartner: "1–5 municipal wards, nagar palikas, or township associations ready to test citizen grievance closure.",
    pilotBenefits: [
      "Full ward-boundary setup & category mapping included",
      "Co-branded town portal ready in under 14 days",
      "No hardware or citizen app install required",
    ],
  },
  {
    id: "clinicpulse",
    name: "ClinicPulse / Dispensary OS",
    tagline: "OPD Token Queues, Lab Records & Monthly Budget Reporting",
    sector: "Healthcare & Clinic Operations",
    category: "Health & Finance",
    stage: "In Pipeline",
    rolloutWindow: "Pilot Cohort Open · 3–4 Weeks Onboarding",
    summary:
      "Simplifies patient queues, lab referral records, staff duty rosters, and monthly government/budget reports for regional clinics and dispensaries.",
    problemSolved:
      "Eliminates handwritten outpatient registers, lost diagnostic slips, and end-of-month manual Excel compilation for doctors and clerks.",
    coreCapabilities: [
      "Fast OPD token queue & patient visit history",
      "One-click monthly Excel & budget compliance reports",
      "Staff attendance & shift scheduling",
    ],
    modulesIncluded: [
      "Live reception OPD token queue & patient screen display",
      "Digital visit notes, prescription prints & lab referral logs",
      "Dispensary stock & expiry alert ledger",
      "One-click monthly Excel & financial summary exports",
    ],
    integrations: ["WhatsApp Prescription Links", "Excel Import/Export", "UPI Billing", "Thermal Slip Print"],
    targetBuyer: "Regional Clinics, Diagnostic Labs & Dispensaries",
    idealPilotPartner: "Outpatient clinics, multi-doctor polyclinics, or diagnostic centers handling 40+ patient visits per day.",
    pilotBenefits: [
      "Custom prescription & report templates matched to your clinic",
      "Legacy Excel patient register migration included",
      "Founding partner pricing locked for 24 months",
    ],
  },
  {
    id: "kirana-ledger",
    name: "KiranaLedger & WhatsApp POS",
    tagline: "Voice Billing, Khata Recovery Links & CA-Ready Tally Accounting",
    sector: "Retail & Wholesale Billing",
    category: "Commerce & Mobility",
    stage: "In Pipeline",
    rolloutWindow: "Pilot Cohort Open · 3–4 Weeks Launch",
    summary:
      "Voice-assisted daily billing, stock tracking, Tally-ready accounts, and polite WhatsApp UPI payment reminders for neighborhood stores and distributors.",
    problemSolved:
      "Stops forgotten credit (udhaar) balances, slow barcode setups, and messy end-of-month GST reconciliations for fast-moving local traders.",
    coreCapabilities: [
      "Quick Hindi/English voice or tap billing",
      "Automated WhatsApp payment links for pending credit",
      "Monthly GST & CA-ready Tally accounting exports",
    ],
    modulesIncluded: [
      "Rapid tap + Hindi/English voice item billing",
      "Customer credit ledger with scheduled WhatsApp UPI nudges",
      "Low-stock & fast-moving SKU margin tracker",
      "Clean GST summary & Tally Prime XML accounting export",
    ],
    integrations: ["Voice Billing AI", "WhatsApp UPI Collect", "Tally Prime XML", "Offline Outbox"],
    targetBuyer: "Retailers, Wholesalers & Regional Distributors",
    idealPilotPartner: "Wholesale distributors, hardware/electrical suppliers, or busy retail stores with recurring credit accounts.",
    pilotBenefits: [
      "Initial product catalog imported from your price list",
      "Direct setup with your CA's Tally fee/sales ledgers",
      "Complimentary 60-day pilot with weekly check-ins",
    ],
  },
  {
    id: "mandisetu",
    name: "MandiSetu",
    tagline: "Offline-First Mandi Lot Auctioning, Weighbridge Logs & Payout Slips",
    sector: "Agri-Trade & Procurement",
    category: "Commerce & Mobility",
    stage: "Pilot Seeking",
    rolloutWindow: "Seeking Founding Mandi · 2–3 Weeks Setup",
    summary:
      "Replaces paper auction slips with digital lot entries, live mandi price tracking, weighbridge records, and instant WhatsApp payout summaries for farmers and traders.",
    problemSolved:
      "Removes disputed handwritten kachi parchi slips, weighbridge entry delays, and manual settlement errors during peak harvest arrivals.",
    coreCapabilities: [
      "Works offline at busy mandi yards & weighbridges",
      "Instant WhatsApp digital slips for farmers",
      "Clear commission-agent settlement ledgers",
    ],
    modulesIncluded: [
      "Offline-ready yard auction & lot weight capture",
      "Automated commission, mandi tax & net payout calculation",
      "Instant bilingual WhatsApp settlement receipts for farmers",
      "Buyer receivable aging & daily procurement summary",
    ],
    integrations: ["Offline IndexedDB Sync", "WhatsApp Receipts", "Excel Rate Cards", "UPI Payout Tracking"],
    targetBuyer: "Agri-Mandis, FPOs & Commodity Buyers",
    idealPilotPartner: "Farmer Producer Organizations (FPOs), commission agents (arhatiyas), or private grain/produce procurement yards.",
    pilotBenefits: [
      "Tailored to your exact commodity & commission rules",
      "Runs on existing Android tablets/phones without new hardware",
      "On-site/remote launch support during harvest cycle",
    ],
  },
  {
    id: "fleetpulse",
    name: "FleetPulse Transit",
    tagline: "No-Hardware QR Student Boarding, Parent Alerts & Route Cost Ledger",
    sector: "School Buses & Local Fleets",
    category: "Commerce & Mobility",
    stage: "In Pipeline",
    rolloutWindow: "Pilot Ready with Android PWA · 2–3 Weeks",
    summary:
      "Uses the bus attendant's smartphone (no expensive GPS hardware needed) to scan student boarding, alert parents on WhatsApp, and track fuel & repair expenses.",
    problemSolved:
      "Eliminates ₹8,000/bus GPS hardware costs and nervous morning calls to the transport desk asking whether a bus has picked up or dropped off students.",
    coreCapabilities: [
      "Phone-based QR student pickup & drop verification",
      "Automatic WhatsApp arrival alerts to parents",
      "Route-wise diesel & maintenance expense tracking",
    ],
    modulesIncluded: [
      "One-tap bus attendant QR boarding & deboarding app",
      "Automated morning pickup & afternoon drop WhatsApp alerts",
      "Fuel fill-up, odometer & repair bill photo log per vehicle",
      "Transport fee vs. route cost profitability dashboard",
    ],
    integrations: ["Offline QR Scan", "WhatsApp Parent Bridge", "SlatePulse Sync", "Receipt Photo Vault"],
    targetBuyer: "School Transport Fleets & Regional Bus Operators",
    idealPilotPartner: "Schools or fleet contractors operating 3–40 buses wanting zero-hardware boarding verification.",
    pilotBenefits: [
      "Zero GPS tracker purchase or SIM recharge lock-in",
      "Plug-and-play sync if already piloting SlatePulse ERP",
      "Printable student bus-pass QR cards generated automatically",
    ],
  },
  {
    id: "grampassbook",
    name: "GramPassbook",
    tagline: "Transparent RWA & Trust Passbooks with Dual-Approval Payouts",
    sector: "Housing Societies & Trusts",
    category: "Health & Finance",
    stage: "Concept Stage",
    rolloutWindow: "Design Partner Co-Build · 4–6 Weeks",
    summary:
      "Gives housing societies and community trusts transparent member passbooks, monthly UPI maintenance links, and dual-approval expense tracking.",
    problemSolved:
      "Ends suspicious spreadsheet accounting, awkward maintenance collection follow-ups, and committee disputes over contractor bills.",
    coreCapabilities: [
      "Members check dues & receipts via zero-login link",
      "Committee approval locks on vendor payouts",
      "Automatic bank statement matching",
    ],
    modulesIncluded: [
      "Zero-login WhatsApp member passbook & UPI maintenance pay",
      "Treasurer + President maker-checker sign-off on payouts",
      "Bank CSV auto-matching against flat/member numbers",
      "Monthly income-expense PDF statement for AGM meetings",
    ],
    integrations: ["UPI Deep Links", "Bank CSV Matcher", "WhatsApp Magic Links", "Tally Export"],
    targetBuyer: "Housing Societies, RWAs & Community Trusts",
    idealPilotPartner: "50–500 unit residential societies, charitable trusts, or temple/samaj committees seeking clean audit trails.",
    pilotBenefits: [
      "Shape workflows directly as a Founding Design Partner",
      "Migration of opening member balances from Excel included",
      "Subsidized co-build pricing for founding committee",
    ],
  },
  {
    id: "skillbridge-local",
    name: "SkillBridge Local",
    tagline: "Voice-Profile Blue-Collar & Regional Staff Hiring by Pin Code",
    sector: "Local Workforce Hiring",
    category: "Community & Civic",
    stage: "In Pipeline",
    rolloutWindow: "Pilot Cohort Open · 4 Weeks Setup",
    summary:
      "Connects verified technicians, drivers, teachers, and retail staff with nearby businesses using simple voice profiles instead of complicated English resumes.",
    problemSolved:
      "Fixes high hiring drop-off where skilled local workers cannot build PDF resumes while nearby employers struggle to find verified talent within 10 km.",
    coreCapabilities: [
      "5-minute WhatsApp voice profile creation",
      "District & pin-code proximity matching",
      "Verified employer listings & direct call connect",
    ],
    modulesIncluded: [
      "Guided WhatsApp voice intake turned into structured skill cards",
      "Distance & pin-code radius filtering for local employers",
      "Phone/ID verification badges and past work references",
      "One-click shortlist & direct interview call scheduling",
    ],
    integrations: ["Voice AI Transcription", "WhatsApp Intake", "Pin-Code Matching", "Verified Call Connect"],
    targetBuyer: "Regional Businesses, Schools & Staffing Teams",
    idealPilotPartner: "Regional staffing agencies, factory/warehouse hubs, or multi-branch retailers hiring continuously across districts.",
    pilotBenefits: [
      "White-label option for district or trade associations",
      "Custom trade categories & bilingual intake prompts",
      "No per-click ad spend—built for direct hiring outcomes",
    ],
  },
];

export const deliveryServices: DeliveryService[] = [
  {
    id: "multi-tenant-erp",
    title: "Custom School, Clinic & Business ERPs",
    subtitle: "Built Around Your Exact Workflow",
    description:
      "We replace messy spreadsheets and disconnected tools with one fast, easy-to-use portal tailored to your staff roles, approvals, and daily operations.",
    deliverables: [
      "Separate role dashboards for owners, managers & staff",
      "1-day migration from your existing Excel/CSV sheets",
      "Complete activity logs so nothing goes missing",
    ],
    proofProject: "Proven in SlatePulse School ERP",
    timeline: "6–10 weeks to launch",
  },
  {
    id: "applied-ai-voice",
    title: "Quiet AI Integration Into Existing Systems",
    subtitle: "No Hype — AI That Runs Silently in Your Workflow",
    description:
      "We don't boast about AI for show. We quietly plug voice notes, document reading, and smart sorting straight into your existing ERP, WhatsApp, or Excel setup—so routine work happens automatically without you worrying about the tech.",
    deliverables: [
      "Voice-to-record & photo-to-entry inside your current tools",
      "Automatic PDF, bill & form extraction into Excel or ERP",
      "Reliable rule-based backups when internet or APIs slow down",
    ],
    proofProject: "Proven in LecturePulse AI & DocuChat Studio",
    timeline: "3–5 weeks integration",
  },
  {
    id: "custom-ai-agents",
    title: "Custom AI Agents Built for Your Business",
    subtitle: "Need Your Own Dedicated Agent? We Build It End-to-End",
    description:
      "When your team wants its own dedicated AI agent—for handling admissions enquiries on WhatsApp, answering policy/document questions, or automating daily operations checks—we engineer it with strict approval rules and full reliability.",
    deliverables: [
      "Custom WhatsApp, web, or internal team AI agents",
      "Connected safely to your real documents, catalog & database",
      "Human approval locks, activity logs & zero guesswork",
    ],
    proofProject: "Engineered with Google Gemini & Guardrails",
    timeline: "3–6 weeks to live agent",
  },
  {
    id: "fintech-tally",
    title: "Fee Billing, UPI Payments & Tally Integration",
    subtitle: "Zero Leakage, Happy Accountants",
    description:
      "Collect payments smoothly via UPI, automatically match bank statements to customer dues, prevent unauthorized discounts, and export clean vouchers to Tally.",
    deliverables: [
      "Instant digital receipts & pending due tracking",
      "Bulk bank statement Excel/CSV payment matching",
      "One-click Tally Prime accounting export",
    ],
    proofProject: "Proven in SlatePulse Finance Suite",
    timeline: "4–6 weeks integration",
  },
  {
    id: "offline-mobile",
    title: "Mobile Apps That Work Anywhere",
    subtitle: "Reliable Even on Low Network",
    description:
      "Fast Android and mobile-web apps built for field teams, teachers, and attendants—capturing attendance, photos, and QR scans offline and syncing automatically.",
    deliverables: [
      "Offline-capable daily check-ins & field forms",
      "Built-in phone camera QR scanning & photo uploads",
      "Installable mobile web app + Android Play Store build",
    ],
    proofProject: "Proven in SlatePulse & Samaaj Connect",
    timeline: "4–8 weeks to launch",
  },
  {
    id: "whatsapp-portals",
    title: "WhatsApp Customer Portals (Zero Login)",
    subtitle: "Customers Act in One Tap",
    description:
      "Stop forcing customers or parents to install another app. Send secure one-tap WhatsApp links for invoices, receipts, schedules, and instant updates.",
    deliverables: [
      "Personalized, secure one-tap customer links",
      "Automated WhatsApp reminders & delivery tracking",
      "Quiet-hour rules so messages never disturb late at night",
    ],
    proofProject: "Proven in SlatePulse Parent Portal",
    timeline: "2–4 weeks setup",
  },
  {
    id: "seo-marketplaces",
    title: "High-Converting Websites, Menus & Marketplaces",
    subtitle: "Designed to Attract & Convert Buyers",
    description:
      "Fast, mobile-ready product catalogs, comparison portals, and interactive calculators built to rank on Google and turn visitors into genuine enquiries.",
    deliverables: [
      "Side-by-side product comparators & calculators",
      "Live database-driven menus & directories",
      "Search-engine optimization & rich social previews",
    ],
    proofProject: "Proven in EVdekho & DineFlow Menu OS",
    timeline: "3–5 weeks launch",
  },
];

export const allProductNamesForSelect = [
  ...flagshipProducts.map((p) => `${p.name} (${p.stage})`),
  ...pipelineProducts.map((p) => `${p.name} (${p.stage})`),
  ...deliveryServices.map((s) => `Custom Service: ${s.title}`),
  "Custom Software / New Venture Partnership",
];
