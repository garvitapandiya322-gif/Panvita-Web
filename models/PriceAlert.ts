import mongoose, { Document, Schema } from 'mongoose'

export interface IPriceAlert extends Document {
  userId: mongoose.Types.ObjectId
  vehicleId: mongoose.Types.ObjectId
  targetPrice: number      // ₹ — trigger when exShowroom drops below this
  alertType: 'price' | 'subsidy' | 'launch'
  isActive: boolean
  triggeredAt?: Date
  createdAt: Date
  updatedAt: Date
}

const PriceAlertSchema = new Schema<IPriceAlert>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
    targetPrice: { type: Number, required: true },
    alertType: { type: String, required: true, enum: ['price', 'subsidy', 'launch'], default: 'price' },
    isActive: { type: Boolean, default: true, index: true },
    triggeredAt: Date,
  },
  { timestamps: true }
)

// One active alert per user+vehicle+type combo
PriceAlertSchema.index({ userId: 1, vehicleId: 1, alertType: 1 }, { unique: true, partialFilterExpression: { isActive: true } })

export const PriceAlert =
  (mongoose.models.PriceAlert as mongoose.Model<IPriceAlert>) ||
  mongoose.model<IPriceAlert>('PriceAlert', PriceAlertSchema)
