import { NextRequest } from 'next/server'
import { getVehicle } from '@/lib/data/vehicles'
import { calculateTco } from '@/lib/calculators'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const vehicleSlug = typeof body?.vehicleSlug === 'string' ? body.vehicleSlug : ''
    const kmPerDay = Number(body?.kmPerDay)
    const years = Number(body?.years ?? 5)
    const electricityTariff = body?.electricityTariff ? Number(body.electricityTariff) : undefined
    const petrolPrice = body?.petrolPrice ? Number(body.petrolPrice) : undefined

    if (!vehicleSlug || !Number.isFinite(kmPerDay) || kmPerDay <= 0) {
      return Response.json(
        { error: 'vehicleSlug and a positive kmPerDay are required' },
        { status: 400 }
      )
    }

    const vehicle = await getVehicle(vehicleSlug)
    if (!vehicle) return Response.json({ error: 'Vehicle not found' }, { status: 404 })

    const result = calculateTco({
      vehicle,
      kmPerDay,
      years: Number.isFinite(years) ? years : 5,
      electricityTariff: Number.isFinite(electricityTariff) ? electricityTariff : undefined,
      petrolPrice: Number.isFinite(petrolPrice) ? petrolPrice : undefined,
    })

    return Response.json(result)
  } catch (err) {
    console.error(err)
    return Response.json({ error: 'TCO calculation failed' }, { status: 500 })
  }
}
