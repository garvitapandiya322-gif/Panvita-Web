export interface CaseStudy {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  industry: string;
  productName: string;
  publishedDate: string;
  readTime: string;
  heroImage: string;
  heroImageAlt: string;
  galleryImages: { src: string; alt: string; caption: string }[];
  headlineMetric: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: { label: string; value: string; detail: string }[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
  relatedService: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "slatepulse-k12-school-erp",
    title: "SlatePulse School ERP: Replacing Paper Registers, App Friction & Tally Rework for K–12 Schools",
    seoTitle: "Case Study: K–12 School ERP with WhatsApp Parent Links & Tally Export",
    seoDescription:
      "How SlatePulse School ERP streamlines K–12 attendance, 60-second substitute teacher cover, UPI fee collection, bank statement matching, and Tally Prime exports without forcing parents to install an app.",
    keywords: [
      "K-12 School ERP India",
      "School Management Software with Tally Export",
      "Zero-Login Parent WhatsApp School Portal",
      "School Fee Leakage Prevention Software",
      "Auto Substitute Teacher Scheduling India",
    ],
    industry: "Education (Primary to Class 12)",
    productName: "SlatePulse School ERP",
    publishedDate: "2026-12-01",
    readTime: "4 min read",
    heroImage: "/images/showcase/slatepulse/01-cover.webp",
    heroImageAlt: "SlatePulse School ERP showcase featuring Director Cockpit, Student 360 analytics, and offline mobile roll call",
    galleryImages: [
      {
        src: "/images/showcase/slatepulse/01-cover.webp",
        alt: "SlatePulse School ERP overview featuring Director fee cockpit and Student 360 records",
        caption: "Director fee collection telemetry, Student 360° analytics, and offline classroom attendance.",
      },
      {
        src: "/images/showcase/slatepulse/02-ecosystem.webp",
        alt: "SlatePulse web analytics paired side by side with Android offline roll-call companion",
        caption: "Unified desktop command dashboard synchronized with an offline Android companion.",
      },
      {
        src: "/images/showcase/slatepulse/03-capabilities.webp",
        alt: "Three-column bento of LecturePulse AI, double-entry UPI fee ledgers, and RBAC student profiles",
        caption: "15-second AI LecturePulse summaries, approval-locked fee concessions, and Tally XML exports.",
      },
      {
        src: "/images/slatepulse-parent.jpg",
        alt: "Parent viewing verified school fee receipt and progress card on smartphone",
        caption: "Parents open fee receipts, UPI pay buttons, and report cards via a secure WhatsApp link.",
      },
    ],
    headlineMetric: "14 Modules · 1-Day Setup",
    summary:
      "Indian K–12 schools across Primary, Upper Primary, and Senior Secondary tiers struggle with fragmented WhatsApp groups, manual register rework, unauthorized fee waivers, and parent portals that nobody downloads. SlatePulse unifies daily academics, staff cover, double-entry fee accounting, and WhatsApp parent links into one system.",
    challenge:
      "School principals spend every morning scrambling to arrange substitute teachers when staff are absent, while office clerks spend weeks re-typing messy registers. Meanwhile, accountants manually match bank statements and re-enter receipts into Tally, and parents ignore traditional school apps that require logins and passwords.",
    solution:
      "PanVita Labs engineered SlatePulse School ERP around seven dedicated staff portals, offline-capable mobile roll call, 15-second voice-assisted lesson logs, a 60-second substitute assignment engine, approval-locked fee discounts, bulk bank statement matching, one-click Tally Prime exports, and zero-login WhatsApp parent links.",
    outcomes: [
      {
        label: "Staff Onboarding",
        value: "1-Day Setup",
        detail: "Import existing Excel/CSV student registers with guided error-fix sheets.",
      },
      {
        label: "Substitute Scheduling",
        value: "< 60 Seconds",
        detail: "Ranks free teachers fairly by subject fit, wing alignment, and weekly load.",
      },
      {
        label: "Parent Adoption",
        value: "Zero App Install",
        detail: "Secure WhatsApp links for UPI fee payments, attendance alerts, and report cards.",
      },
      {
        label: "Accounting Accuracy",
        value: "Tally Prime Ready",
        detail: "Approval locks on waivers, bulk bank matching, and complete staff audit logs.",
      },
    ],
    deliverables: [
      "7 role-isolated school portals (Trust Director to Bus Attendant)",
      "15-second voice & whiteboard photo lesson logs with printable exam paper builder",
      "60-second substitute cover engine & homework overload alerts",
      "UPI fee counter, approval-locked waivers, bank CSV matching & Tally export",
      "CBSE/ICSE/State Board student lists, 75% attendance alerts & QR Transfer Certificates",
    ],
    faqs: [
      {
        question: "Do parents need to download a mobile app to use SlatePulse?",
        answer:
          "No. Parents receive a secure, personalized link directly on WhatsApp to view pending fees, pay via UPI, download receipts, and view student progress cards.",
      },
      {
        question: "Does SlatePulse replace our Chartered Accountant's Tally workflow?",
        answer:
          "No. SlatePulse exports balanced, duplicate-safe vouchers formatted for Tally Prime so your accountant and CA keep using Tally without manual re-entry.",
      },
    ],
    relatedService: "Custom Service: Custom School, Clinic & Business ERPs",
  },
  {
    slug: "samaaj-connect-community-platform",
    title: "Samaaj Connect: Digitizing Multi-Generational Family Trees & Local Business Directories",
    seoTitle: "Case Study: Community Network, Family Tree App & Local Business Directory",
    seoDescription:
      "How Samaaj Connect brings 8+ generations of family lineage, verified member registries, matrimony profiles, blood-donor search, and local business listings into one web and Android app.",
    keywords: [
      "Community Management App India",
      "Family Tree Software Platform",
      "Verified Business Directory App",
      "Matrimony and Samaj Portal Development",
      "Capacitor Android Community App",
    ],
    industry: "Community & Social Networks",
    productName: "Samaaj Connect",
    publishedDate: "2026-11-18",
    readTime: "3 min read",
    heroImage: "/images/showcase/samaaj-connect/01-cover.webp",
    heroImageAlt: "Samaaj Connect civic and kinship web and Android OS platform showcase",
    galleryImages: [
      {
        src: "/images/showcase/samaaj-connect/01-cover.webp",
        alt: "Samaaj Connect civic and kinship platform overview across desktop, tablet, and Android APK",
        caption: "Multi-tenant web and Capacitor Android app built for regional communities and lineage networks.",
      },
      {
        src: "/images/showcase/samaaj-connect/02-desk-workspace.webp",
        alt: "Synchronized web and mobile community feed with Tithi Panchang and announcements",
        caption: "Live announcements, Tithi Panchang events, and bilingual feeds synced across desktop and phone.",
      },
      {
        src: "/images/showcase/samaaj-connect/03-mobile-vanshavali.webp",
        alt: "Android smartphone showing interactive multi-generation Vanshavali tree and Blood SOS inbox",
        caption: "Pinch-to-zoom multi-generation Vanshavali trees paired with instant Blood SOS notifications.",
      },
      {
        src: "/images/showcase/samaaj-connect/05-merchant-udhyog.webp",
        alt: "Udyog Business Bazaar verified local merchant directory on web and smartphone",
        caption: "Member-verified local business bazaar and classifieds directory.",
      },
    ],
    headlineMetric: "8+ Gen Lineage · Android + Web",
    summary:
      "Regional communities and family trusts traditionally rely on bulky printed directories that go out of date within months. Samaaj Connect transforms family registries, matrimony discovery, emergency blood-donor contacts, and member-owned businesses into a living mobile platform.",
    challenge:
      "Printed community books cannot be searched by city, profession, or emergency blood group, while public social networks expose sensitive family details to strangers and spam.",
    solution:
      "PanVita Labs built a privacy-first community platform featuring an interactive multi-generation family tree, committee-moderated member onboarding, a searchable local business & classifieds directory, matrimony matching, and an Android mobile app.",
    outcomes: [
      {
        label: "Lineage Depth",
        value: "8+ Generations",
        detail: "Visual family tree connecting households across cities and branches.",
      },
      {
        label: "Verification",
        value: "Admin Moderated",
        detail: "Role-based approval workflows keep member profiles and business listings authentic.",
      },
      {
        label: "Platform Reach",
        value: "Web + Android",
        detail: "Fast mobile web portal paired with an installable Android app.",
      },
    ],
    deliverables: [
      "Interactive multi-generation family tree explorer",
      "Committee moderation & member verification portal",
      "Local business directory, classifieds, matrimony & blood-donor network",
      "Mobile web & Android app delivery",
    ],
    faqs: [
      {
        question: "How is member privacy protected on a community platform?",
        answer:
          "Only verified community members approved by designated administrators can access member directories, family trees, and contact details.",
      },
    ],
    relatedService: "Custom Service: Mobile Apps That Work Anywhere",
  },
  {
    slug: "evdekho-ev-discovery-portal",
    title: "EVdekho: Helping Electric Vehicle Buyers Compare Real-World Range & City Costs",
    seoTitle: "Case Study: EV Comparison Marketplace & Real-World Range Calculator Platform",
    seoDescription:
      "How EVdekho combines programmatic city guides, side-by-side electric vehicle comparisons, and real-world range calculators to capture high-intent EV buyers.",
    keywords: [
      "Electric Vehicle Comparison Website",
      "EV Range Calculator Platform",
      "SEO Marketplace Development India",
      "Automotive Discovery Portal Case Study",
    ],
    industry: "Automotive & Mobility",
    productName: "EVdekho",
    publishedDate: "2026-11-05",
    readTime: "3 min read",
    heroImage: "/images/showcase/evdekho/01-cover.webp",
    heroImageAlt: "EVdekho India two-wheeler discovery engine, match wizard, and TCO math showcase",
    galleryImages: [
      {
        src: "/images/showcase/evdekho/01-cover.webp",
        alt: "EVdekho Decision Engine architecture featuring 50 SEO routes, EV models, and state subsidies",
        caption: "Programmatic city discovery portal with verified real-world range and 5-year TCO math.",
      },
      {
        src: "/images/showcase/evdekho/03-match-wizard.webp",
        alt: "30-second EV Match Wizard ranking electric scooters by daily commute and fit score",
        caption: "4-step EV Match Wizard ranking models with monthly fuel savings.",
      },
      {
        src: "/images/showcase/evdekho/04-compare-verdict.webp",
        alt: "Side-by-side comparison of electric scooters with automated decision verdict",
        caption: "Side-by-side multi-model comparison with cost-per-km and winner callouts.",
      },
      {
        src: "/images/showcase/evdekho/05-tco-calculator.webp",
        alt: "Interactive 5-year petrol vs EV total cost of ownership savings calculator",
        caption: "Real-world petrol vs. EV 5-year ownership cost calculator.",
      },
    ],
    headlineMetric: "Programmatic SEO · Buyer Tools",
    summary:
      "First-time electric vehicle buyers face conflicting brochure range claims and confusing city pricing. EVdekho gives buyers transparent side-by-side comparisons, real-world range test tools, and city-specific EV guides.",
    challenge:
      "Generic auto portals bury electric vehicles under legacy petrol filters and offer little help estimating real daily range, charging costs, or city-specific incentives.",
    solution:
      "PanVita Labs designed and shipped an SEO-focused vehicle discovery platform featuring structured vehicle comparison pages, interactive range and fuel-savings calculators, city-level buying pages, and an editorial review blog.",
    outcomes: [
      {
        label: "Buyer Clarity",
        value: "Side-by-Side",
        detail: "Instant comparison of range, battery efficiency, and charging times.",
      },
      {
        label: "Organic Discovery",
        value: "City SEO Routes",
        detail: "Dedicated city and vehicle pages structured for Google search visibility.",
      },
      {
        label: "Engagement",
        value: "Interactive Tools",
        detail: "Built-in range-test and savings calculators keep buyers researching on-site.",
      },
    ],
    deliverables: [
      "Side-by-side vehicle spec & efficiency comparator",
      "Interactive range-test & petrol-vs-EV savings calculators",
      "City-specific EV guides & editorial CMS",
      "Search-engine-ready sitemaps & structured product data",
    ],
    faqs: [
      {
        question: "Can PanVita Labs build similar comparison portals for other industries?",
        answer:
          "Yes. Our marketplace and comparison architecture adapts cleanly to solar equipment, real estate, electronics, financial products, and B2B catalogs.",
      },
    ],
    relatedService: "Custom Service: High-Converting Websites, Menus & Marketplaces",
  },
  {
    slug: "dineflow-qr-digital-menu",
    title: "DineFlow Menu OS: Zero-Reprint QR Digital Menus for Restaurants & Cafes",
    seoTitle: "Case Study: Dynamic QR Restaurant Menu & Live Dish Availability System",
    seoDescription:
      "How DineFlow Menu OS eliminates menu reprinting costs with scan-to-view mobile QR menus and instant kitchen availability and price updates.",
    keywords: [
      "QR Digital Menu Software India",
      "Restaurant Menu Management System",
      "Hospitality SaaS Case Study",
      "Live Restaurant Catalog App",
    ],
    industry: "Hospitality & Food Service",
    productName: "DineFlow Menu OS",
    publishedDate: "2026-10-20",
    readTime: "3 min read",
    heroImage: "/images/dineflow-qr.jpg",
    heroImageAlt: "Cafe table with wooden QR stand and phone showing DineFlow digital restaurant menu",
    galleryImages: [
      {
        src: "/images/dineflow-qr.jpg",
        alt: "Guest smartphone displaying visual DineFlow digital menu via table QR stand",
        caption: "Guests scan the table QR stand to view crisp dish photos, categories, and prices.",
      },
      {
        src: "/images/dineflow-kitchen.jpg",
        alt: "Manager tablet showing Available and Sold Out dish toggle controls",
        caption: "Managers update prices, chef specials, and sold-out status across tables in seconds.",
      },
    ],
    headlineMetric: "Live Sync · Zero Reprints",
    summary:
      "Restaurants waste money reprinting menus every season and frustrate diners when popular items are out of stock or PDF menus won't load smoothly on mobile.",
    challenge:
      "Static QR PDFs are slow to zoom on phones and force staff to manually cross out unavailable dishes or apologize at the table after guests have already decided.",
    solution:
      "PanVita Labs built a database-backed digital menu system where diners scan a table QR code to browse fast, photo-rich categories—while restaurant managers toggle dish availability and prices live from any phone or tablet.",
    outcomes: [
      {
        label: "Print Savings",
        value: "Zero Reprints",
        detail: "Update seasonal specials and prices anytime without reprinting paper.",
      },
      {
        label: "Guest Experience",
        value: "Instant Mobile UI",
        detail: "Smooth category scrolling in any browser with zero app download.",
      },
      {
        label: "Kitchen Sync",
        value: "Live Availability",
        detail: "One-tap Sold Out switches hide unavailable dishes immediately.",
      },
    ],
    deliverables: [
      "Mobile-first QR guest menu with category jump navigation",
      "Real-time dish, category, and pricing manager console",
      "Cloud database catalog with instant live updates",
    ],
    faqs: [
      {
        question: "Do diners need to install an app when scanning the table QR code?",
        answer:
          "No. The menu opens instantly inside the guest's mobile web browser in under two seconds.",
      },
    ],
    relatedService: "Custom Service: High-Converting Websites, Menus & Marketplaces",
  },
  {
    slug: "docuchat-ai-document-studio",
    title: "DocuChat Studio: Turning Long Documents into Print-Ready Executive Briefs",
    seoTitle: "Case Study: AI Document Assistant & Print-Ready Report Workspace",
    seoDescription:
      "How DocuChat Studio combines conversational AI document analysis with clean, formatted print and PDF report views for teams and analysts.",
    keywords: [
      "AI Document Assistant Case Study",
      "Print Ready AI Report Generator",
      "Enterprise Document Intelligence Tool",
      "Custom AI Workflow Development",
    ],
    industry: "AI & Productivity",
    productName: "DocuChat Studio",
    publishedDate: "2026-10-10",
    readTime: "3 min read",
    heroImage: "/images/docuchat-workspace.jpg",
    heroImageAlt: "Laptop showing DocuChat Studio two-pane AI assistant and printable summary report",
    galleryImages: [
      {
        src: "/images/docuchat-workspace.jpg",
        alt: "Two-pane AI Document Assistant workspace beside neatly printed executive summary pages",
        caption: "Conversational Q&A paired with structured, print-ready executive summaries.",
      },
    ],
    headlineMetric: "Print-Ready · AI Workspace",
    summary:
      "Teams using general-purpose AI chat tools still waste hours copying raw answers into word processors, fixing broken tables, and formatting documents before sharing with clients.",
    challenge:
      "Standard AI chat windows are built for quick back-and-forth messages, not clean multi-section reports ready for boardrooms, students, or client printouts.",
    solution:
      "PanVita Labs built a focused two-pane AI workspace that pairs guided document Q&A with a clean, safely formatted output view and a dedicated print-ready layout.",
    outcomes: [
      {
        label: "Formatting Time",
        value: "Print-Ready Output",
        detail: "Tables, headings, and checklists render cleanly without manual cleanup.",
      },
      {
        label: "Content Safety",
        value: "Clean Sanitization",
        detail: "Safe rendering prevents broken layouts or unsafe HTML in shared reports.",
      },
    ],
    deliverables: [
      "Two-pane AI chat and structured summary workspace",
      "Dedicated print and PDF export layout",
      "Clean executive typography for tables and checklists",
    ],
    faqs: [
      {
        question: "Can this workflow connect to our internal PDFs or company templates?",
        answer:
          "Yes. We customize document assistants to read your organization's PDFs, SOPs, and branded report templates.",
      },
    ],
    relatedService: "Custom Service: Practical AI Assistants & Document Automation",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
