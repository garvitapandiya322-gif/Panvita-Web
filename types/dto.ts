export interface VehicleDTO {
  slug: string
  name: string
  brand: string
  category: 'scooter' | 'motorcycle' | 'moped'
  year: number
  status: 'available' | 'upcoming' | 'discontinued'
  isFeatured: boolean
  isActive: boolean
  price: {
    exShowroom: number
    onRoad: number
    emi?: number
  }
  specs: {
    battery: {
      capacity: number
      type: string
      removable: boolean
      warrantyYears: number
    }
    motor: {
      type: string
      power: number
      peakPower?: number
      torque: number
    }
    range: {
      claimed: number
      realWorld?: number
      realWorldCity?: number
      realWorldHighway?: number
    }
    charging: {
      homeTime: number
      fastTime?: number
      fastChargeSupported: boolean
      portType: string
    }
    performance: {
      topSpeed: number
      acceleration?: string
    }
    dimensions: {
      weight?: number
      seatHeight?: number
      groundClearance?: number
      bootSpace?: number
    }
    features: {
      display?: string
      connectivity?: string[]
      ridingModes?: string[]
      reverseMode?: boolean
      cruiseControl?: boolean
      geoFencing?: boolean
      ipRating?: string
      antiTheft?: boolean
      appControl?: boolean
    }
  }
  images: {
    thumbnail: string
    gallery: string[]
    colors: Array<{ name: string; hex: string; imageUrl?: string }>
  }
  subsidies: {
    fameII?: number
    stateSubsidies: Array<{ state: string; amount: number; conditions?: string }>
    updatedAt?: string
  }
  ratings: {
    overall?: number
    range?: number
    build?: number
    service?: number
    app?: number
    valueForMoney?: number
    reviewCount: number
  }
  seo: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string[]
  }
  tags: string[]
  updatedAt?: string
}

export interface BlogDTO {
  slug: string
  title: string
  excerpt: string
  content: string
  category: 'news' | 'comparison' | 'guide' | 'review' | 'policy'
  tags: string[]
  author: { name: string; avatar?: string }
  featuredImage: string
  seo: { metaTitle: string; metaDescription: string }
  status: 'draft' | 'published' | 'archived'
  publishedAt?: string
  views: number
  readTime: number
}

export interface SubsidyDTO {
  state: string
  stateName: string
  subsidyAmount: number
  maxVehiclePrice?: number
  conditions?: string
  sourceUrl?: string
  validFrom?: string
  validUntil?: string
  isActive: boolean
}
