import { NextRequest } from 'next/server'
import { getVehicles } from '@/lib/data/vehicles'
import { runWizardRecommendation, type HomeChargingType } from '@/lib/calculators'

const VALID_HOME_TYPES: HomeChargingType[] = [
  'independent',
  'apartment_with_parking',
  'apartment_no_parking',
]

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const commuteKm = Number(body?.commuteKm)
    const budget = Number(body?.budget)
    const city = typeof body?.city === 'string' ? body.city.trim() : ''
    const homeType = VALID_HOME_TYPES.includes(body?.homeType)
      ? (body.homeType as HomeChargingType)
      : 'apartment_with_parking'
    const priority =
      body?.priority === 'range' || body?.priority === 'value' || body?.priority === 'performance'
        ? body.priority
        : undefined

    if (!Number.isFinite(commuteKm) || commuteKm <= 0 || !Number.isFinite(budget) || budget <= 0) {
      return Response.json(
        { error: 'Valid positive commuteKm and budget are required' },
        { status: 400 }
      )
    }

    const vehicles = await getVehicles({ status: 'available' })
    const result = runWizardRecommendation(vehicles, {
      commuteKm,
      budget,
      city: city || 'Bengaluru',
      homeType,
      priority,
    })

    return Response.json(result)
  } catch (err) {
    console.error(err)
    return Response.json({ error: 'Wizard recommendation failed' }, { status: 500 })
  }
}
