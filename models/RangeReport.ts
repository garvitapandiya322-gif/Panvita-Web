import mongoose, { Document, Schema } from 'mongoose'

export interface IRangeReport extends Document {
  vehicleId: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  reportedRange: number       // km — actual range user experienced
  city: string
  state: string
  ridingCondition: 'city' | 'highway' | 'mixed'
  riderLoad: 'solo' | 'pillion' | 'loaded'
  weatherCondition: 'normal' | 'hot' | 'cold' | 'rainy'
  ridingMode: 'eco' | 'normal' | 'sport'
  batteryAgeMonths: number
  verified: boolean
  createdAt: Date
}

const RangeReportSchema = new Schema<IRangeReport>(
  {
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    reportedRange: { type: Number, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true, index: true },
    ridingCondition: { type: String, required: true, enum: ['city', 'highway', 'mixed'] },
    riderLoad: { type: String, required: true, enum: ['solo', 'pillion', 'loaded'] },
    weatherCondition: { type: String, required: true, enum: ['normal', 'hot', 'cold', 'rainy'] },
    ridingMode: { type: String, required: true, enum: ['eco', 'normal', 'sport'] },
    batteryAgeMonths: { type: Number, required: true },
    verified: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
)

// For aggregating real-world range by vehicle + conditions
RangeReportSchema.index({ vehicleId: 1, ridingCondition: 1 })

export const RangeReport =
  (mongoose.models.RangeReport as mongoose.Model<IRangeReport>) ||
  mongoose.model<IRangeReport>('RangeReport', RangeReportSchema)
