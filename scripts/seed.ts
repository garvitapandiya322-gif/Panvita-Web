// scripts/seed.ts
// Run: npm run seed
import mongoose from 'mongoose'
import { Vehicle } from '../models/Vehicle'
import { Blog } from '../models/Blog'
import { SubsidyDatabase } from '../models/SubsidyDatabase'
import { CATALOG_BLOGS, CATALOG_SUBSIDIES, CATALOG_VEHICLES } from '../lib/data/catalog'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017'

async function seed() {
  await mongoose.connect(MONGODB_URI, { dbName: 'evpedia' })
  console.log('Connected to MongoDB')

  await Vehicle.deleteMany({})
  await Blog.deleteMany({})
  await SubsidyDatabase.deleteMany({})
  console.log('Cleared existing data')

  await Vehicle.insertMany(
    CATALOG_VEHICLES.map((v) => ({
      ...v,
      subsidies: {
        ...v.subsidies,
        updatedAt: v.subsidies.updatedAt ? new Date(v.subsidies.updatedAt) : new Date(),
      },
    }))
  )
  console.log(`Seeded ${CATALOG_VEHICLES.length} vehicles`)

  await Blog.insertMany(
    CATALOG_BLOGS.map((b) => ({
      ...b,
      publishedAt: b.publishedAt ? new Date(b.publishedAt) : new Date(),
    }))
  )
  console.log(`Seeded ${CATALOG_BLOGS.length} blog posts`)

  await SubsidyDatabase.insertMany(
    CATALOG_SUBSIDIES.map((s) => ({
      ...s,
      validFrom: s.validFrom ? new Date(s.validFrom) : undefined,
      validUntil: s.validUntil ? new Date(s.validUntil) : undefined,
    }))
  )
  console.log(`Seeded ${CATALOG_SUBSIDIES.length} state subsidies`)

  await mongoose.disconnect()
  console.log('Seed complete!')
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
