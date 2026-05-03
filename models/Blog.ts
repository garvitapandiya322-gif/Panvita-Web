import mongoose, { Document, Schema } from 'mongoose'

export interface IBlog extends Document {
  slug: string
  title: string
  excerpt: string
  content: string  // rich HTML string
  category: 'news' | 'comparison' | 'guide' | 'review' | 'policy'
  tags: string[]
  author: { name: string; avatar?: string }
  featuredImage: string
  seo: { metaTitle: string; metaDescription: string }
  status: 'draft' | 'published' | 'archived'
  publishedAt?: Date
  views: number
  readTime: number  // estimated minutes
  createdAt: Date
  updatedAt: Date
}

const BlogSchema = new Schema<IBlog>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['news', 'comparison', 'guide', 'review', 'policy'],
      index: true,
    },
    tags: [String],
    author: {
      name: { type: String, required: true },
      avatar: String,
    },
    featuredImage: { type: String, default: '' },
    seo: {
      metaTitle: { type: String, required: true },
      metaDescription: { type: String, required: true },
    },
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft', index: true },
    publishedAt: Date,
    views: { type: Number, default: 0 },
    readTime: { type: Number, default: 5 },
  },
  { timestamps: true }
)

BlogSchema.index({ status: 1, publishedAt: -1 })
BlogSchema.index({ tags: 1 })  // multikey index for tag filtering

export const Blog =
  (mongoose.models.Blog as mongoose.Model<IBlog>) ||
  mongoose.model<IBlog>('Blog', BlogSchema)
