import mongoose, { Document, Schema } from 'mongoose'

export interface ISubsidyDatabase extends Document {
  state: string           // ISO state code, unique, e.g. 'MH', 'KA'
  stateName: string       // Full name e.g. 'Maharashtra'
  subsidyAmount: number   // ₹
  maxVehiclePrice?: number // eligibility cap in ₹
  conditions?: string
  sourceUrl?: string
  validFrom?: Date
  validUntil?: Date
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const SubsidyDatabaseSchema = new Schema<ISubsidyDatabase>(
  {
    state: { type: String, required: true, unique: true, uppercase: true, index: true },
    stateName: { type: String, required: true },
    subsidyAmount: { type: Number, required: true },
    maxVehiclePrice: Number,
    conditions: String,
    sourceUrl: String,
    validFrom: Date,
    validUntil: Date,
    isActive: { type: Boolean, default: true, index: true },
  },
  // timestamps: true so updatedAt is auto-refreshed on .save()
  { timestamps: true }
)

SubsidyDatabaseSchema.index({ isActive: 1, state: 1 })

export const SubsidyDatabase =
  (mongoose.models.SubsidyDatabase as mongoose.Model<ISubsidyDatabase>) ||
  mongoose.model<ISubsidyDatabase>('SubsidyDatabase', SubsidyDatabaseSchema)
