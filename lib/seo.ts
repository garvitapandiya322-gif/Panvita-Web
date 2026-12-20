import type { BlogDTO, VehicleDTO } from '@/types/dto'

export const SITE_URL = 'https://evpedia.in'
export const SITE_NAME = 'EVPedia'

export interface CitySeoMeta {
  slug: string
  name: string
  stateCode: string
  stateName: string
  electricityRate: number
  petrolPrice: number
  chargingHubsNote: string
}

export const SUPPORTED_CITIES: CitySeoMeta[] = [
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    stateCode: 'KA',
    stateName: 'Karnataka',
    electricityRate: 7.5,
    petrolPrice: 102.9,
    chargingHubsNote: 'Dense Ather Grid, Vida & Bolt fast-charging coverage across tech corridors.',
  },
  {
    slug: 'mumbai',
    name: 'Mumbai',
    stateCode: 'MH',
    stateName: 'Maharashtra',
    electricityRate: 9.0,
    petrolPrice: 103.5,
    chargingHubsNote: '100% road tax & registration waiver active; strong high-rise charging demand.',
  },
  {
    slug: 'delhi',
    name: 'Delhi',
    stateCode: 'DL',
    stateName: 'Delhi',
    electricityRate: 6.5,
    petrolPrice: 94.8,
    chargingHubsNote: 'Lowest domestic electricity tariffs + Delhi EV Policy registration incentives.',
  },
  {
    slug: 'pune',
    name: 'Pune',
    stateCode: 'MH',
    stateName: 'Maharashtra',
    electricityRate: 8.2,
    petrolPrice: 103.6,
    chargingHubsNote: 'India’s EV manufacturing hub with wide dealer service availability.',
  },
  {
    slug: 'hyderabad',
    name: 'Hyderabad',
    stateCode: 'TG',
    stateName: 'Telangana',
    electricityRate: 7.8,
    petrolPrice: 107.4,
    chargingHubsNote: 'High petrol costs (₹107+/L) accelerate EV break-even to under 18 months.',
  },
  {
    slug: 'chennai',
    name: 'Chennai',
    stateCode: 'TN',
    stateName: 'Tamil Nadu',
    electricityRate: 6.8,
    petrolPrice: 100.8,
    chargingHubsNote: '100% Motor Vehicle Tax exemption active until Dec 2026.',
  },
  {
    slug: 'ahmedabad',
    name: 'Ahmedabad',
    stateCode: 'GJ',
    stateName: 'Gujarat',
    electricityRate: 6.2,
    petrolPrice: 94.7,
    chargingHubsNote: 'Gujarat EV Policy offers up to ₹15,000 subsidy on models under ₹1.50L ex-showroom.',
  },
  {
    slug: 'jaipur',
    name: 'Jaipur',
    stateCode: 'RJ',
    stateName: 'Rajasthan',
    electricityRate: 7.6,
    petrolPrice: 104.9,
    chargingHubsNote: 'Rajasthan SGST reimbursement + battery capacity rebate available.',
  },
]

export const POPULAR_COMPARISONS: Array<{ slugs: [string, string]; label: string }> = [
  { slugs: ['ola-s1-pro', 'ather-450x-gen4'], label: 'Ola S1 Pro vs Ather 450X' },
  { slugs: ['ather-rizta-z', 'tvs-iqube-st'], label: 'Ather Rizta vs TVS iQube' },
  { slugs: ['bajaj-chetak-premium', 'tvs-iqube-st'], label: 'Bajaj Chetak vs TVS iQube' },
  { slugs: ['ola-s1-x-plus', 'ampere-nexus-st'], label: 'Ola S1 X+ vs Ampere Nexus' },
]

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "India's EV two-wheeler decision engine — real-world range, state subsidies, TCO savings, and personalized EV matching.",
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/vehicles?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  }
}

export function buildProductJsonLd(vehicle: VehicleDTO) {
  const realRange = vehicle.specs.range.realWorld ?? vehicle.specs.range.claimed
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${vehicle.brand} ${vehicle.name}`,
    brand: { '@type': 'Brand', name: vehicle.brand },
    category: `Electric ${vehicle.category}`,
    description:
      vehicle.seo.metaDescription ??
      `${vehicle.brand} ${vehicle.name} electric ${vehicle.category} with ${realRange} km real-world range and ${vehicle.specs.battery.capacity} kWh battery.`,
    url: `${SITE_URL}/vehicles/${vehicle.slug}`,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: vehicle.price.exShowroom,
      availability:
        vehicle.status === 'available'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/PreOrder',
      url: `${SITE_URL}/vehicles/${vehicle.slug}`,
    },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Real-World Range', value: `${realRange} km` },
      { '@type': 'PropertyValue', name: 'Claimed Range', value: `${vehicle.specs.range.claimed} km` },
      { '@type': 'PropertyValue', name: 'Battery Capacity', value: `${vehicle.specs.battery.capacity} kWh` },
      { '@type': 'PropertyValue', name: 'Top Speed', value: `${vehicle.specs.performance.topSpeed} km/h` },
    ],
  }

  if (vehicle.ratings.overall && vehicle.ratings.reviewCount > 0) {
    jsonLd.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: vehicle.ratings.overall,
      reviewCount: vehicle.ratings.reviewCount,
      bestRating: 5,
      worstRating: 1,
    }
  }

  return jsonLd
}

export function buildFaqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function buildItemListJsonLd(name: string, vehicles: VehicleDTO[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: vehicles.length,
    itemListElement: vehicles.map((v, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: `${SITE_URL}/vehicles/${v.slug}`,
      name: `${v.brand} ${v.name}`,
    })),
  }
}

export function buildArticleJsonLd(post: BlogDTO) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: post.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  }
}
