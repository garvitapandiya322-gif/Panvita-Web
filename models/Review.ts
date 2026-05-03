import mongoose, { Document, Schema } from 'mongoose'

export interface IReview extends Document {
  vehicleId: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  ratings: {
    overall: number
    range: number
    build: number
    service: number
    app: number
    valueForMoney: number
  }
  title: string
  body: string
  pros: string[]
  cons: string[]
  ownershipMonths: number
  verifiedOwner: boolean
  rcDocumentUrl?: string   // Cloudflare R2 URL of uploaded RC book scan
  helpfulCount: number
  status: 'pending' | 'approved' | 'rejected'
  createdAt: Date
  updatedAt: Date
}

const ReviewSchema = new Schema<IReview>(
  {
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    ratings: {
      overall: { type: Number, required: true, min: 1, max: 5 },
      range: { type: Number, required: true, min: 1, max: 5 },
      build: { type: Number, required: true, min: 1, max: 5 },
      service: { type: Number, required: true, min: 1, max: 5 },
      app: { type: Number, required: true, min: 1, max: 5 },
      valueForMoney: { type: Number, required: true, min: 1, max: 5 },
    },
    title: { type: String, required: true },
    body: { type: String, required: true },
    pros: [String],
    cons: [String],
    ownershipMonths: { type: Number, required: true },
    verifiedOwner: { type: Boolean, default: false },
    rcDocumentUrl: String,
    helpfulCount: { type: Number, default: 0 },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
  },
  { timestamps: true }
)

// Prevent duplicate reviews from same user for same vehicle
ReviewSchema.index({ vehicleId: 1, userId: 1 }, { unique: true })

export const Review =
  (mongoose.models.Review as mongoose.Model<IReview>) ||
  mongoose.model<IReview>('Review', ReviewSchema)
