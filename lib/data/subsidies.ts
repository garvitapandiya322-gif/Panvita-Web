import { connectDB } from '@/lib/mongodb'
import { SubsidyDatabase } from '@/models/SubsidyDatabase'
import { CATALOG_SUBSIDIES } from '@/lib/data/catalog'
import type { SubsidyDTO } from '@/types/dto'

function toSubsidyDTO(doc: Record<string, unknown>): SubsidyDTO {
  return {
    state: String(doc.state),
    stateName: String(doc.stateName),
    subsidyAmount: Number(doc.subsidyAmount),
    maxVehiclePrice: typeof doc.maxVehiclePrice === 'number' ? doc.maxVehiclePrice : undefined,
    conditions: doc.conditions ? String(doc.conditions) : undefined,
    sourceUrl: doc.sourceUrl ? String(doc.sourceUrl) : undefined,
    validFrom: doc.validFrom ? new Date(String(doc.validFrom)).toISOString() : undefined,
    validUntil: doc.validUntil ? new Date(String(doc.validUntil)).toISOString() : undefined,
    isActive: Boolean(doc.isActive),
  }
}

export async function getSubsidies(): Promise<SubsidyDTO[]> {
  try {
    await connectDB()
    if ((await SubsidyDatabase.countDocuments({ isActive: true })) > 0) {
      const docs = await SubsidyDatabase.find({ isActive: true }).sort({ stateName: 1 }).lean()
      return docs.map((d) => toSubsidyDTO(d as unknown as Record<string, unknown>))
    }
  } catch {
    // Fallback gracefully
  }
  return [...CATALOG_SUBSIDIES].sort((a, b) => a.stateName.localeCompare(b.stateName))
}

export async function getSubsidy(state: string): Promise<SubsidyDTO | null> {
  const upper = state.toUpperCase()
  try {
    await connectDB()
    if ((await SubsidyDatabase.countDocuments({ isActive: true })) > 0) {
      const doc = await SubsidyDatabase.findOne({ state: upper, isActive: true }).lean()
      return doc ? toSubsidyDTO(doc as unknown as Record<string, unknown>) : null
    }
  } catch {
    // Fallback gracefully
  }
  return CATALOG_SUBSIDIES.find((s) => s.state === upper && s.isActive) ?? null
}
