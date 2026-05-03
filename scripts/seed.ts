// scripts/seed.ts
// Run: npm run seed  (or: npx ts-node --project tsconfig.scripts.json scripts/seed.ts)
import mongoose from 'mongoose'
import { Vehicle } from '../models/Vehicle'
import { Blog } from '../models/Blog'
import { SubsidyDatabase } from '../models/SubsidyDatabase'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/evpedia'

async function seed() {
  await mongoose.connect(MONGODB_URI, { dbName: 'evpedia' })
  console.log('Connected to MongoDB')

  // Clear existing seed data
  await Vehicle.deleteMany({})
  await Blog.deleteMany({})
  await SubsidyDatabase.deleteMany({})
  console.log('Cleared existing data')

  // ── Vehicles ──────────────────────────────────────────────────────────────

  await Vehicle.insertMany([
    {
      slug: 'ola-s1-pro',
      name: 'S1 Pro',
      brand: 'Ola Electric',
      category: 'scooter',
      year: 2024,
      status: 'available',
      isFeatured: true,
      isActive: true,
      price: { exShowroom: 147499, onRoad: 159000, emi: 3500 },
      specs: {
        battery: { capacity: 4.0, type: 'NMC', removable: false, warrantyYears: 8 },
        motor: { type: 'PMSM Hub Motor', power: 8500, peakPower: 11000, torque: 58 },
        range: { claimed: 195, realWorld: 130, realWorldCity: 115, realWorldHighway: 145 },
        charging: { homeTime: 6.5, fastTime: 1.5, fastChargeSupported: true, portType: 'Proprietary' },
        performance: { topSpeed: 120, acceleration: '0-40 in 3.0s' },
        dimensions: { weight: 125, seatHeight: 792, groundClearance: 165, bootSpace: 36 },
        features: {
          display: '7-inch touchscreen',
          connectivity: ['Bluetooth', 'WiFi', 'OTA Updates'],
          ridingModes: ['Normal', 'Sports', 'Hyper', 'Eco'],
          reverseMode: true,
          cruiseControl: true,
          geoFencing: true,
          ipRating: 'IP67',
          antiTheft: true,
          appControl: true,
        },
      },
      images: {
        thumbnail: 'https://ik.imagekit.io/evpedia/vehicles/ola-s1-pro/thumb.webp',
        gallery: [],
        colors: [
          { name: 'Jet Black', hex: '#1a1a1a' },
          { name: 'Porcelain White', hex: '#f5f5f0' },
          { name: 'Coral Glam', hex: '#FF6B47' },
        ],
      },
      subsidies: {
        fameII: 0,
        stateSubsidies: [
          { state: 'MH', amount: 15000, conditions: 'First 10,000 buyers' },
          { state: 'DL', amount: 5000 },
        ],
        updatedAt: new Date(),
      },
      tags: ['top-pick', 'best-performance', 'feature-rich'],
      ratings: { overall: 4.1, range: 3.8, build: 4.0, service: 3.2, app: 4.5, valueForMoney: 4.2, reviewCount: 0 },
      seo: {
        metaTitle: 'Ola S1 Pro (2024) Price, Range, Specs | EVPedia',
        metaDescription: 'Ola S1 Pro: 195km claimed range, 120kmh top speed, 7-inch touchscreen. Check real-world range, on-road price, and EMI options.',
        keywords: ['ola s1 pro', 'ola electric scooter', 'ola s1 pro price', 'ola s1 pro range'],
      },
    },
    {
      slug: 'ather-450x-gen4',
      name: '450X Gen 4',
      brand: 'Ather Energy',
      category: 'scooter',
      year: 2024,
      status: 'available',
      isFeatured: true,
      isActive: true,
      price: { exShowroom: 154999, onRoad: 168000, emi: 3700 },
      specs: {
        battery: { capacity: 3.7, type: 'NMC', removable: false, warrantyYears: 7 },
        motor: { type: 'PMSM', power: 6200, peakPower: 8100, torque: 26 },
        range: { claimed: 150, realWorld: 105, realWorldCity: 95, realWorldHighway: 118 },
        charging: { homeTime: 5.45, fastTime: 0.75, fastChargeSupported: true, portType: 'Proprietary (450X dock)' },
        performance: { topSpeed: 90, acceleration: '0-40 in 3.3s' },
        dimensions: { weight: 108, seatHeight: 787, groundClearance: 170, bootSpace: 22 },
        features: {
          display: '7-inch dashboard',
          connectivity: ['Bluetooth', 'WiFi'],
          ridingModes: ['Eco', 'Ride', 'Sport', 'Warp'],
          reverseMode: false,
          cruiseControl: true,
          geoFencing: true,
          ipRating: 'IP67',
          antiTheft: true,
          appControl: true,
        },
      },
      images: {
        thumbnail: 'https://ik.imagekit.io/evpedia/vehicles/ather-450x-gen4/thumb.webp',
        gallery: [],
        colors: [
          { name: 'Cosmic Black', hex: '#1a1a2e' },
          { name: 'Salt White', hex: '#f8f8f8' },
          { name: 'Space Grey', hex: '#8a8a8a' },
        ],
      },
      subsidies: {
        fameII: 0,
        stateSubsidies: [
          { state: 'KA', amount: 5000 },
          { state: 'MH', amount: 10000 },
        ],
        updatedAt: new Date(),
      },
      tags: ['best-build', 'best-range', 'editors-choice'],
      ratings: { overall: 4.4, range: 4.0, build: 4.6, service: 4.2, app: 4.3, valueForMoney: 4.0, reviewCount: 0 },
      seo: {
        metaTitle: 'Ather 450X Gen 4 (2024) Price, Range, Specs | EVPedia',
        metaDescription: 'Ather 450X Gen 4: 150km claimed range, best-in-class build quality, fast 45-min charge. Compare with Ola S1 Pro.',
        keywords: ['ather 450x', 'ather 450x gen 4', 'ather electric scooter', 'ather 450x price'],
      },
    },
    {
      slug: 'bajaj-chetak-premium',
      name: 'Chetak Premium',
      brand: 'Bajaj',
      category: 'scooter',
      year: 2024,
      status: 'available',
      isFeatured: false,
      isActive: true,
      price: { exShowroom: 134499, onRoad: 145000, emi: 3200 },
      specs: {
        battery: { capacity: 3.2, type: 'NMC', removable: false, warrantyYears: 5 },
        motor: { type: 'BLDC Hub Motor', power: 4200, peakPower: 5500, torque: 16 },
        range: { claimed: 127, realWorld: 95, realWorldCity: 88, realWorldHighway: 102 },
        charging: { homeTime: 5.0, fastChargeSupported: false, portType: 'Type-2' },
        performance: { topSpeed: 73, acceleration: '0-40 in 4.5s' },
        dimensions: { weight: 118, seatHeight: 770, groundClearance: 160, bootSpace: 18 },
        features: {
          display: '5-inch TFT cluster',
          connectivity: ['Bluetooth'],
          ridingModes: ['Eco', 'Sport'],
          reverseMode: false,
          cruiseControl: false,
          geoFencing: false,
          ipRating: 'IP67',
          antiTheft: true,
          appControl: true,
        },
      },
      images: {
        thumbnail: 'https://ik.imagekit.io/evpedia/vehicles/bajaj-chetak-premium/thumb.webp',
        gallery: [],
        colors: [
          { name: 'Hazel Brown', hex: '#8B6914' },
          { name: 'Cyber White', hex: '#F0EEE9' },
          { name: 'Dusk Blue', hex: '#2E4057' },
        ],
      },
      subsidies: {
        fameII: 0,
        stateSubsidies: [
          { state: 'GJ', amount: 20000, conditions: 'Up to ₹1.5L vehicle price' },
          { state: 'RJ', amount: 10000 },
        ],
        updatedAt: new Date(),
      },
      tags: ['great-value', 'city-commuter', 'reliable-brand'],
      ratings: { overall: 3.9, range: 3.5, build: 4.3, service: 4.0, app: 3.4, valueForMoney: 4.1, reviewCount: 0 },
      seo: {
        metaTitle: 'Bajaj Chetak Premium (2024) Price, Range, Specs | EVPedia',
        metaDescription: 'Bajaj Chetak Premium: retro-modern design, 127km claimed range, Type-2 charging. Trusted Bajaj reliability for city commutes.',
        keywords: ['bajaj chetak', 'chetak electric', 'bajaj chetak price', 'chetak premium 2024'],
      },
    },
  ])
  console.log('✅ Seeded 3 vehicles')

  // ── Blog ──────────────────────────────────────────────────────────────────

  await Blog.insertMany([
    {
      slug: 'ola-s1-pro-vs-ather-450x-2024',
      title: 'Ola S1 Pro vs Ather 450X Gen 4 (2024): Which Should You Buy?',
      excerpt: "Two of India's best electric scooters go head to head — we compare range, performance, build quality, and ownership costs so you don't have to.",
      content: '<h2>Introduction</h2><p>The Ola S1 Pro and Ather 450X are the two electric scooters Indian buyers most often shortlist. They sit at similar price points (~₹1.5L on-road) but represent very different philosophies...</p><p><em>(Full article content goes here)</em></p>',
      category: 'comparison',
      tags: ['ola-s1-pro', 'ather-450x', 'comparison', 'best-ev-scooter'],
      author: { name: 'EVPedia Team', avatar: '' },
      featuredImage: 'https://ik.imagekit.io/evpedia/blog/ola-vs-ather-2024.webp',
      seo: {
        metaTitle: 'Ola S1 Pro vs Ather 450X Gen 4 (2024) — Detailed Comparison | EVPedia',
        metaDescription: 'Ola S1 Pro or Ather 450X Gen 4? We compare range, charging, build, and service network so you can decide with confidence.',
      },
      status: 'published',
      publishedAt: new Date('2026-04-15'),
      views: 0,
      readTime: 8,
    },
  ])
  console.log('✅ Seeded 1 blog post')

  // ── Subsidies ─────────────────────────────────────────────────────────────

  await SubsidyDatabase.insertMany([
    {
      state: 'MH',
      stateName: 'Maharashtra',
      subsidyAmount: 10000,
      maxVehiclePrice: 150000,
      conditions: 'Valid for two-wheelers; first-come first-served basis',
      sourceUrl: 'https://evdrive.maharashtra.gov.in',
      validFrom: new Date('2024-01-01'),
      validUntil: new Date('2024-12-31'),
      isActive: true,
    },
    {
      state: 'KA',
      stateName: 'Karnataka',
      subsidyAmount: 5000,
      conditions: 'For FAME-II registered vehicles purchased in Karnataka',
      sourceUrl: 'https://kredl.kar.nic.in',
      validFrom: new Date('2024-01-01'),
      isActive: true,
    },
    {
      state: 'DL',
      stateName: 'Delhi',
      subsidyAmount: 5000,
      maxVehiclePrice: 200000,
      conditions: 'Delhi EV Policy 2024; first 10,000 registrations per year',
      sourceUrl: 'https://ev.delhi.gov.in',
      validFrom: new Date('2024-01-01'),
      isActive: true,
    },
    {
      state: 'GJ',
      stateName: 'Gujarat',
      subsidyAmount: 20000,
      maxVehiclePrice: 150000,
      conditions: 'Gujarat EV Policy; limited to 10,000 units per quarter',
      sourceUrl: 'https://geda.gujarat.gov.in',
      validFrom: new Date('2024-01-01'),
      isActive: true,
    },
    {
      state: 'RJ',
      stateName: 'Rajasthan',
      subsidyAmount: 10000,
      conditions: 'Rajasthan EV Policy 2022; valid for FAME-II registered models',
      sourceUrl: 'https://energy.rajasthan.gov.in',
      validFrom: new Date('2024-01-01'),
      isActive: true,
    },
  ])
  console.log('✅ Seeded 5 state subsidies')

  await mongoose.disconnect()
  console.log('\n🎉 Seed complete!')
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
