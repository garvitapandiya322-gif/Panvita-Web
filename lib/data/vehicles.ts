import { cache } from 'react'
import { connectDB } from '@/lib/mongodb'
import { Vehicle } from '@/models/Vehicle'
import { escapeRegExp } from '@/lib/utils'
import { CATALOG_VEHICLES } from '@/lib/data/catalog'
import type { VehicleDTO } from '@/types/dto'

export interface VehicleFilters {
  brand?: string
  category?: string
  minPrice?: number
  maxPrice?: number
  minRange?: number
  status?: string
  sort?: 'featured' | 'price-asc' | 'price-desc' | 'range-desc' | 'rating-desc'
}

function toVehicleDTO(doc: Record<string, unknown>): VehicleDTO {
  const subsidies = (doc.subsidies as Record<string, unknown> | undefined) ?? {}
  const stateSubsidies = Array.isArray(subsidies.stateSubsidies)
    ? subsidies.stateSubsidies.map((s: Record<string, unknown>) => ({
        state: String(s.state ?? ''),
        amount: Number(s.amount ?? 0),
        conditions: s.conditions ? String(s.conditions) : undefined,
      }))
    : []

  return {
    slug: String(doc.slug),
    name: String(doc.name),
    brand: String(doc.brand),
    category: doc.category as VehicleDTO['category'],
    year: Number(doc.year),
    status: doc.status as VehicleDTO['status'],
    isFeatured: Boolean(doc.isFeatured),
    isActive: Boolean(doc.isActive),
    price: doc.price as VehicleDTO['price'],
    specs: doc.specs as VehicleDTO['specs'],
    images: doc.images as VehicleDTO['images'],
    subsidies: {
      fameII: typeof subsidies.fameII === 'number' ? subsidies.fameII : 0,
      stateSubsidies,
      updatedAt: subsidies.updatedAt ? new Date(String(subsidies.updatedAt)).toISOString() : undefined,
    },
    ratings: doc.ratings as VehicleDTO['ratings'],
    seo: (doc.seo as VehicleDTO['seo']) ?? {},
    tags: Array.isArray(doc.tags) ? doc.tags.map(String) : [],
    updatedAt: doc.updatedAt ? new Date(String(doc.updatedAt)).toISOString() : undefined,
  }
}

function filterFallbackVehicles(filters: VehicleFilters): VehicleDTO[] {
  const list = CATALOG_VEHICLES.filter((v) => {
    if (!v.isActive) return false
    if (filters.status && v.status !== filters.status) return false
    if (filters.brand && v.brand.toLowerCase() !== filters.brand.toLowerCase()) return false
    if (filters.category && v.category !== filters.category) return false
    if (filters.minPrice && v.price.exShowroom < filters.minPrice) return false
    if (filters.maxPrice && v.price.exShowroom > filters.maxPrice) return false
    const effectiveRange = v.specs.range.realWorld ?? v.specs.range.claimed
    if (filters.minRange && effectiveRange < filters.minRange) return false
    return true
  })

  return sortVehicles(list, filters.sort)
}

function sortVehicles(list: VehicleDTO[], sort?: VehicleFilters['sort']): VehicleDTO[] {
  const copy = [...list]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price.onRoad - b.price.onRoad)
    case 'price-desc':
      return copy.sort((a, b) => b.price.onRoad - a.price.onRoad)
    case 'range-desc':
      return copy.sort(
        (a, b) =>
          (b.specs.range.realWorld ?? b.specs.range.claimed) -
          (a.specs.range.realWorld ?? a.specs.range.claimed)
      )
    case 'rating-desc':
      return copy.sort((a, b) => (b.ratings.overall ?? 0) - (a.ratings.overall ?? 0))
    default:
      return copy.sort(
        (a, b) =>
          Number(b.isFeatured) - Number(a.isFeatured) ||
          (b.ratings.overall ?? 0) - (a.ratings.overall ?? 0)
      )
  }
}

export async function getVehicles(filters: VehicleFilters = {}): Promise<VehicleDTO[]> {
  try {
    await connectDB()
    const query: Record<string, unknown> = { isActive: true }
    if (filters.brand) {
      query.brand = new RegExp(`^${escapeRegExp(filters.brand)}$`, 'i')
    }
    if (filters.category) query.category = filters.category
    if (filters.status) query.status = filters.status
    if (filters.minPrice || filters.maxPrice) {
      const priceQuery: Record<string, number> = {}
      if (filters.minPrice) priceQuery.$gte = filters.minPrice
      if (filters.maxPrice) priceQuery.$lte = filters.maxPrice
      query['price.exShowroom'] = priceQuery
    }
    if (filters.minRange) {
      query.$or = [
        { 'specs.range.realWorld': { $gte: filters.minRange } },
        { 'specs.range.claimed': { $gte: filters.minRange } },
      ]
    }
    const docs = await Vehicle.find(query).lean()
    if (docs.length > 0 || (await Vehicle.countDocuments({ isActive: true })) > 0) {
      return sortVehicles(
        docs.map((d) => toVehicleDTO(d as unknown as Record<string, unknown>)),
        filters.sort
      )
    }
  } catch {
    // Fallback gracefully when MongoDB is unreachable (e.g. offline build/CI)
  }
  return filterFallbackVehicles(filters)
}

export async function getFeaturedVehicles(limit = 4): Promise<VehicleDTO[]> {
  const vehicles = await getVehicles({ status: 'available' })
  const featured = vehicles.filter((v) => v.isFeatured)
  return (featured.length >= limit ? featured : vehicles).slice(0, limit)
}

export const getVehicle = cache(async (slug: string): Promise<VehicleDTO | null> => {
  try {
    await connectDB()
    const doc = await Vehicle.findOne({ slug, isActive: true }).lean()
    if (doc) return toVehicleDTO(doc as unknown as Record<string, unknown>)
    if ((await Vehicle.countDocuments({ isActive: true })) > 0) return null
  } catch {
    // Fallback gracefully
  }
  return CATALOG_VEHICLES.find((v) => v.slug === slug && v.isActive) ?? null
})

export async function getVehiclesForCompare(slugs: string[]): Promise<VehicleDTO[]> {
  if (slugs.length === 0) return []
  try {
    await connectDB()
    const docs = await Vehicle.find({ slug: { $in: slugs }, isActive: true }).lean()
    if (docs.length > 0 || (await Vehicle.countDocuments({ isActive: true })) > 0) {
      const mapped = docs.map((d) => toVehicleDTO(d as unknown as Record<string, unknown>))
      return slugs
        .map((s) => mapped.find((m) => m.slug === s))
        .filter((v): v is VehicleDTO => Boolean(v))
    }
  } catch {
    // Fallback gracefully
  }
  return slugs
    .map((s) => CATALOG_VEHICLES.find((v) => v.slug === s && v.isActive))
    .filter((v): v is VehicleDTO => Boolean(v))
}

export async function searchVehicles(q: string): Promise<VehicleDTO[]> {
  const clean = q.trim()
  if (!clean) return []
  const regex = new RegExp(escapeRegExp(clean), 'i')
  try {
    await connectDB()
    if ((await Vehicle.countDocuments({ isActive: true })) > 0) {
      const docs = await Vehicle.find({
        isActive: true,
        $or: [{ name: regex }, { brand: regex }, { tags: regex }],
      })
        .limit(10)
        .lean()
      return docs.map((d) => toVehicleDTO(d as unknown as Record<string, unknown>))
    }
  } catch {
    // Fallback gracefully
  }
  return CATALOG_VEHICLES.filter(
    (v) =>
      v.isActive &&
      (regex.test(v.name) || regex.test(v.brand) || v.tags.some((t) => regex.test(t)))
  ).slice(0, 10)
}

export async function getAvailableBrands(): Promise<string[]> {
  const vehicles = await getVehicles()
  return [...new Set(vehicles.map((v) => v.brand))].sort()
}

export async function getAllVehicleSlugs(): Promise<string[]> {
  try {
    await connectDB()
    const docs = await Vehicle.find({ isActive: true }, { slug: 1 }).lean()
    if (docs.length > 0) return docs.map((d) => String(d.slug))
  } catch {
    // Fallback gracefully
  }
  return CATALOG_VEHICLES.filter((v) => v.isActive).map((v) => v.slug)
}
