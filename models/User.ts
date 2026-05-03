import mongoose, { Document, Schema } from 'mongoose'

export interface IUser extends Document {
  name: string
  email: string
  image?: string
  provider: 'google' | 'email'
  role: 'user' | 'admin'
  savedVehicles: mongoose.Types.ObjectId[]
  emailPreferences: {
    priceAlerts: boolean
    subsidyAlerts: boolean
    newsletter: boolean
  }
  createdAt: Date
  lastLoginAt: Date
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  image: String,
  provider: { type: String, required: true, enum: ['google', 'email'] },
  role: { type: String, required: true, enum: ['user', 'admin'], default: 'user' },
  savedVehicles: [{ type: Schema.Types.ObjectId, ref: 'Vehicle' }],
  emailPreferences: {
    priceAlerts: { type: Boolean, default: true },
    subsidyAlerts: { type: Boolean, default: true },
    newsletter: { type: Boolean, default: false },
  },
  createdAt: { type: Date, default: Date.now },
  lastLoginAt: { type: Date, default: Date.now },
})

export const User =
  (mongoose.models.User as mongoose.Model<IUser>) ||
  mongoose.model<IUser>('User', UserSchema)
