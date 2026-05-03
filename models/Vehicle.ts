import mongoose, { Document, Schema } from 'mongoose'

export interface IVehicle extends Document {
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
      capacity: number       // kWh
      type: string           // e.g. 'NMC', 'LFP'
      removable: boolean
      warrantyYears: number
    }
    motor: {
      type: string
      power: number          // watts
      peakPower?: number
      torque: number         // Nm
    }
    range: {
      claimed: number        // km (manufacturer claim)
      realWorld?: number     // community median km
      realWorldCity?: number
      realWorldHighway?: number
    }
    charging: {
      homeTime: number       // hours for full charge at home
      fastTime?: number      // hours with fast charger
      fastChargeSupported: boolean
      portType: string       // e.g. 'Type-2', 'CCS2', 'Proprietary'
    }
    performance: {
      topSpeed: number       // kmh
      acceleration?: string  // e.g. '0-40 in 3.9s'
    }
    dimensions: {
      weight?: number        // kg
      seatHeight?: number    // mm
      groundClearance?: number // mm
      bootSpace?: number     // litres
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
    thumbnail: string        // Cloudflare R2 URL
    gallery: string[]
    colors: Array<{ name: string; hex: string; imageUrl?: string }>
  }

  subsidies: {
    fameII?: number
    stateSubsidies: Array<{ state: string; amount: number; conditions?: string }>
    updatedAt?: Date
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

  // Display badges on VehicleCard (e.g. 'top-pick', 'best-range', 'great-value')
  tags: string[]

  competitors: mongoose.Types.ObjectId[]

  createdAt: Date
  updatedAt: Date
}

const VehicleSchema = new Schema<IVehicle>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    brand: { type: String, required: true, index: true },
    category: { type: String, required: true, enum: ['scooter', 'motorcycle', 'moped'], index: true },
    year: { type: Number, required: true, index: true },
    status: { type: String, required: true, enum: ['available', 'upcoming', 'discontinued'], default: 'available', index: true },
    isFeatured: { type: Boolean, default: false, index: true },
    isActive: { type: Boolean, default: true, index: true },

    price: {
      exShowroom: { type: Number, required: true, index: true },
      onRoad: { type: Number, required: true },
      emi: Number,
    },

    specs: {
      battery: {
        capacity: { type: Number, required: true },
        type: { type: String, required: true },
        removable: { type: Boolean, default: false },
        warrantyYears: { type: Number, default: 3 },
      },
      motor: {
        type: { type: String, required: true },
        power: { type: Number, required: true },
        peakPower: Number,
        torque: { type: Number, required: true },
      },
      range: {
        claimed: { type: Number, required: true, index: true },
        realWorld: Number,
        realWorldCity: Number,
        realWorldHighway: Number,
      },
      charging: {
        homeTime: { type: Number, required: true },
        fastTime: Number,
        fastChargeSupported: { type: Boolean, default: false },
        portType: { type: String, required: true },
      },
      performance: {
        topSpeed: { type: Number, required: true },
        acceleration: String,
      },
      dimensions: {
        weight: Number,
        seatHeight: Number,
        groundClearance: Number,
        bootSpace: Number,
      },
      features: {
        display: String,
        connectivity: [String],
        ridingModes: [String],
        reverseMode: Boolean,
        cruiseControl: Boolean,
        geoFencing: Boolean,
        ipRating: String,
        antiTheft: Boolean,
        appControl: Boolean,
      },
    },

    images: {
      thumbnail: { type: String, default: '' },
      gallery: [String],
      colors: [{ name: String, hex: String, imageUrl: String }],
    },

    subsidies: {
      fameII: Number,
      stateSubsidies: [{ state: String, amount: Number, conditions: String }],
      updatedAt: Date,
    },

    ratings: {
      overall: Number,
      range: Number,
      build: Number,
      service: Number,
      app: Number,
      valueForMoney: Number,
      reviewCount: { type: Number, default: 0 },
    },

    seo: {
      metaTitle: String,
      metaDescription: String,
      keywords: [String],
    },

    tags: [{ type: String, index: true }],

    competitors: [{ type: Schema.Types.ObjectId, ref: 'Vehicle' }],
  },
  { timestamps: true }
)

// Compound indexes for common query patterns
VehicleSchema.index({ isActive: 1, brand: 1, category: 1 })
VehicleSchema.index({ isActive: 1, 'price.exShowroom': 1 })
// Homepage featured query — both fields always used together
VehicleSchema.index({ isActive: 1, isFeatured: 1 })

export const Vehicle =
  (mongoose.models.Vehicle as mongoose.Model<IVehicle>) ||
  mongoose.model<IVehicle>('Vehicle', VehicleSchema)
