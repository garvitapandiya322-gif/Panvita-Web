import { NextRequest } from 'next/server'
import { getVehicle } from '@/lib/data/vehicles'
import { getSubsidy } from '@/lib/data/subsidies'
import { calculateSubsidy } from '@/lib/calculators'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const vehicleSlug = typeof body?.vehicleSlug === 'string' ? body.vehicleSlug : ''
    const state = typeof body?.state === 'string' ? body.state : ''

    if (!vehicleSlug || !state) {
      return Response.json({ error: 'vehicleSlug and state are required' }, { status: 400 })
    }

    const [vehicle, subsidy] = await Promise.all([
      getVehicle(vehicleSlug),
      getSubsidy(state),
    ])

    if (!vehicle) return Response.json({ error: 'Vehicle not found' }, { status: 404 })

    const result = calculateSubsidy(vehicle, state, subsidy)
    return Response.json(result)
  } catch (err) {
    console.error(err)
    return Response.json({ error: 'Subsidy calculation failed' }, { status: 500 })
  }
}
