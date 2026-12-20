import type { SubsidyDTO, VehicleDTO } from '@/types/dto'

/** Typical Indian petrol scooter baseline (~45 kmpl at ₹103/L = ₹2.29/km + maintenance) */
export const DEFAULT_PETROL_PRICE_PER_LITER = 103
export const DEFAULT_PETROL_MILEAGE_KMPL = 45
export const DEFAULT_PETROL_BASELINE_PRICE = 102000 // comparable 110-125cc petrol scooter on-road
export const DEFAULT_ELECTRICITY_TARIFF = 8 // ₹/kWh domestic slab avg
export const CHARGING_EFFICIENCY_LOSS = 1.12 // ~12% AC-to-DC charger & BMS loss
export const EV_ANNUAL_MAINTENANCE = 1800
export const PETROL_ANNUAL_MAINTENANCE = 5200

export interface TcoInput {
  vehicle: VehicleDTO
  kmPerDay: number
  years: number
  electricityTariff?: number
  petrolPrice?: number
  petrolOnRoadBaseline?: number
}

export interface TcoResult {
  vehicleSlug: string
  vehicleName: string
  brand: string
  onRoadPrice: number
  realWorldRange: number
  kmPerMonth: number
  costPerKmEv: number
  costPerKmPetrol: number
  monthlyRunningEv: number
  monthlyRunningPetrol: number
  monthlyMaintenanceSavings: number
  monthlySavings: number
  yearlySavings: number
  totalNetSavings: number
  pricePremiumOverPetrol: number
  paybackMonths: number | null
  fiveYearEvTotal: number
  fiveYearPetrolTotal: number
}

export function getEffectiveRealRange(vehicle: VehicleDTO): number {
  return (
    vehicle.specs.range.realWorld ??
    Math.round(vehicle.specs.range.claimed * 0.72)
  )
}

export function calculateCostPerKm(
  vehicle: VehicleDTO,
  electricityTariff = DEFAULT_ELECTRICITY_TARIFF
): number {
  const realRange = Math.max(1, getEffectiveRealRange(vehicle))
  const kwhPerKm = (vehicle.specs.battery.capacity * CHARGING_EFFICIENCY_LOSS) / realRange
  return Math.round(kwhPerKm * electricityTariff * 100) / 100
}

export function calculateTco({
  vehicle,
  kmPerDay,
  years,
  electricityTariff = DEFAULT_ELECTRICITY_TARIFF,
  petrolPrice = DEFAULT_PETROL_PRICE_PER_LITER,
  petrolOnRoadBaseline = DEFAULT_PETROL_BASELINE_PRICE,
}: TcoInput): TcoResult {
  const safeKmPerDay = Math.max(1, Math.min(200, kmPerDay))
  const safeYears = Math.max(1, Math.min(10, years))
  const kmPerMonth = Math.round(safeKmPerDay * 30)

  const realWorldRange = getEffectiveRealRange(vehicle)
  const costPerKmEv = calculateCostPerKm(vehicle, electricityTariff)
  const costPerKmPetrol = Math.round((petrolPrice / DEFAULT_PETROL_MILEAGE_KMPL) * 100) / 100

  const monthlyRunningEv = costPerKmEv * kmPerMonth
  const monthlyRunningPetrol = costPerKmPetrol * kmPerMonth
  const monthlyMaintenanceSavings = (PETROL_ANNUAL_MAINTENANCE - EV_ANNUAL_MAINTENANCE) / 12

  const monthlySavings = (monthlyRunningPetrol - monthlyRunningEv) + monthlyMaintenanceSavings
  const yearlySavings = monthlySavings * 12

  const pricePremiumOverPetrol = Math.max(0, vehicle.price.onRoad - petrolOnRoadBaseline)
  const paybackMonths =
    monthlySavings > 0
      ? pricePremiumOverPetrol === 0
        ? 1
        : Math.ceil(pricePremiumOverPetrol / monthlySavings)
      : null

  const evTotalOwnership =
    vehicle.price.onRoad + (monthlyRunningEv * 12 + EV_ANNUAL_MAINTENANCE) * safeYears
  const petrolTotalOwnership =
    petrolOnRoadBaseline + (monthlyRunningPetrol * 12 + PETROL_ANNUAL_MAINTENANCE) * safeYears

  const totalNetSavings = Math.round(petrolTotalOwnership - evTotalOwnership)

  return {
    vehicleSlug: vehicle.slug,
    vehicleName: `${vehicle.brand} ${vehicle.name}`,
    brand: vehicle.brand,
    onRoadPrice: vehicle.price.onRoad,
    realWorldRange,
    kmPerMonth,
    costPerKmEv,
    costPerKmPetrol,
    monthlyRunningEv: Math.round(monthlyRunningEv),
    monthlyRunningPetrol: Math.round(monthlyRunningPetrol),
    monthlyMaintenanceSavings: Math.round(monthlyMaintenanceSavings),
    monthlySavings: Math.round(monthlySavings),
    yearlySavings: Math.round(yearlySavings),
    totalNetSavings,
    pricePremiumOverPetrol,
    paybackMonths,
    fiveYearEvTotal: Math.round(evTotalOwnership),
    fiveYearPetrolTotal: Math.round(petrolTotalOwnership),
  }
}

export interface SubsidyCalculationResult {
  vehicleSlug: string
  vehicleName: string
  exShowroomPrice: number
  onRoadPrice: number
  centralIncentive: number
  centralSchemeName: string
  stateSubsidy: number
  stateCode: string
  stateName: string
  eligible: boolean
  ineligibilityReason: string | null
  conditions: string | null
  sourceUrl: string | null
  totalSubsidy: number
  finalPrice: number
}

export function calculateSubsidy(
  vehicle: VehicleDTO,
  stateCode: string,
  stateRecord: SubsidyDTO | null,
  referenceDate = new Date()
): SubsidyCalculationResult {
  const upperCode = stateCode.toUpperCase()
  const centralIncentive = vehicle.subsidies.fameII ?? 0
  const vehicleOverride = vehicle.subsidies.stateSubsidies.find(
    (s) => s.state.toUpperCase() === upperCode
  )

  let stateSubsidy = vehicleOverride?.amount ?? stateRecord?.subsidyAmount ?? 0
  let eligible = true
  let ineligibilityReason: string | null = null

  if (stateRecord?.validUntil && new Date(stateRecord.validUntil) < referenceDate) {
    eligible = false
    ineligibilityReason = `State subsidy policy for ${stateRecord.stateName} expired on ${new Date(
      stateRecord.validUntil
    ).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}.`
    stateSubsidy = 0
  } else if (
    stateRecord?.maxVehiclePrice &&
    vehicle.price.exShowroom > stateRecord.maxVehiclePrice
  ) {
    eligible = false
    ineligibilityReason = `Ex-showroom price exceeds the ₹${stateRecord.maxVehiclePrice.toLocaleString(
      'en-IN'
    )} cap for ${stateRecord.stateName}.`
    stateSubsidy = 0
  }

  const totalSubsidy = centralIncentive + stateSubsidy
  const finalPrice = Math.max(0, vehicle.price.onRoad - totalSubsidy)

  return {
    vehicleSlug: vehicle.slug,
    vehicleName: `${vehicle.brand} ${vehicle.name}`,
    exShowroomPrice: vehicle.price.exShowroom,
    onRoadPrice: vehicle.price.onRoad,
    centralIncentive,
    centralSchemeName: 'PM E-DRIVE / Central',
    stateSubsidy,
    stateCode: upperCode,
    stateName: stateRecord?.stateName ?? upperCode,
    eligible,
    ineligibilityReason,
    conditions: vehicleOverride?.conditions ?? stateRecord?.conditions ?? null,
    sourceUrl: stateRecord?.sourceUrl ?? null,
    totalSubsidy,
    finalPrice,
  }
}

export type HomeChargingType = 'independent' | 'apartment_with_parking' | 'apartment_no_parking'

export interface WizardInput {
  commuteKm: number
  budget: number
  city: string
  homeType: HomeChargingType
  priority?: 'range' | 'value' | 'performance'
}

export interface WizardRecommendation {
  vehicleSlug: string
  name: string
  brand: string
  category: VehicleDTO['category']
  thumbnail: string
  fitScore: number
  monthlyNetCost: number
  monthlySavingsVsPetrol: number
  onRoadPrice: number
  realWorldRange: number
  homeChargeTime: number
  fastChargeSupported: boolean
  chargesPerWeek: number
  reasoning: string
  vehicle: VehicleDTO
}

export interface WizardResult {
  recommendations: WizardRecommendation[]
  relaxedBudget: boolean
  chargingFeasibility: {
    available: boolean
    canChargeHome: boolean
    avgChargeTimeHours: number
    recommendation: string
  }
  monthlyCommuteNeed: number
}

const CHARGING_HUB_CITIES = [
  'mumbai',
  'delhi',
  'bengaluru',
  'bangalore',
  'pune',
  'hyderabad',
  'chennai',
  'ahmedabad',
  'gurugram',
  'noida',
  'jaipur',
  'kochi',
  'kolkata',
]

export function runWizardRecommendation(
  vehicles: VehicleDTO[],
  input: WizardInput
): WizardResult {
  const safeCommute = Math.max(5, Math.min(150, input.commuteKm || 25))
  const safeBudget = Math.max(60000, Math.min(400000, input.budget || 140000))
  const canChargeHome = input.homeType !== 'apartment_no_parking'
  const cityLower = (input.city || '').trim().toLowerCase()
  const hasPublicHubs = CHARGING_HUB_CITIES.some((c) => cityLower.includes(c))

  const withinBudget = vehicles.filter((v) => v.price.onRoad <= safeBudget * 1.12)
  const pool = withinBudget.length > 0 ? withinBudget : vehicles
  const relaxedBudget = withinBudget.length === 0

  const scored: WizardRecommendation[] = pool
    .map((v) => {
      let score = 45
      const realRange = getEffectiveRealRange(v)

      // Range comfort: 2x daily commute is ideal; <1x daily commute penalized heavily
      if (realRange < safeCommute * 1.15) {
        score -= 20
      } else {
        score += Math.min(28, (realRange / (safeCommute * 2.2)) * 28)
      }

      // Budget fit
      const budgetDeltaRatio = (safeBudget - v.price.onRoad) / safeBudget
      score += Math.max(-22, Math.min(18, budgetDeltaRatio * 35 + 8))

      // Charging practicality
      if (canChargeHome) {
        score += 8
      } else if (v.specs.charging.fastChargeSupported || v.specs.battery.removable) {
        score += 14 // Crucial for apartment riders without parking sockets
      } else {
        score -= 10
      }

      // Priority preference boost
      if (input.priority === 'range' && realRange >= 110) score += 8
      if (input.priority === 'value' && v.price.onRoad <= 125000) score += 8
      if (input.priority === 'performance' && v.specs.performance.topSpeed >= 95) score += 8

      // Community rating boost
      if (v.ratings.overall) {
        score += (v.ratings.overall - 3.5) * 6
      }

      const tco = calculateTco({ vehicle: v, kmPerDay: safeCommute, years: 5 })
      const monthlyNetCost = (v.price.emi ?? Math.round(v.price.onRoad / 42)) + tco.monthlyRunningEv
      const chargesPerWeek = Math.max(1, Math.ceil((safeCommute * 6) / Math.max(1, realRange * 0.85)))

      const batteryNote = v.specs.battery.removable
        ? 'removable battery lets you charge indoors'
        : v.specs.charging.fastChargeSupported
          ? 'supports fast charging'
          : `charges overnight in ${formatChargeHoursLabel(v.specs.charging.homeTime)}`

      const reasoning =
        realRange >= safeCommute * 2
          ? `Covers ${safeCommute} km/day with ${chargesPerWeek} charges/week; ${batteryNote}.`
          : `Gives ${realRange} km real range for your ${safeCommute} km commute; ${batteryNote}.`

      return {
        vehicleSlug: v.slug,
        name: v.name,
        brand: v.brand,
        category: v.category,
        thumbnail: v.images.thumbnail,
        fitScore: Math.min(99, Math.max(35, Math.round(score))),
        monthlyNetCost: Math.round(monthlyNetCost),
        monthlySavingsVsPetrol: Math.max(0, tco.monthlySavings),
        onRoadPrice: v.price.onRoad,
        realWorldRange: realRange,
        homeChargeTime: v.specs.charging.homeTime,
        fastChargeSupported: v.specs.charging.fastChargeSupported,
        chargesPerWeek,
        reasoning,
        vehicle: v,
      }
    })
    .sort((a, b) => b.fitScore - a.fitScore)
    .slice(0, 3)

  const avgChargeTimeHours =
    scored.length > 0
      ? Number(
          (
            scored.reduce((sum, item) => sum + item.homeChargeTime, 0) / scored.length
          ).toFixed(1)
        )
      : 5

  return {
    recommendations: scored,
    relaxedBudget,
    chargingFeasibility: {
      available: canChargeHome || hasPublicHubs,
      canChargeHome,
      avgChargeTimeHours,
      recommendation: canChargeHome
        ? `A standard 5A/15A household socket at home easily handles an overnight top-up (~${avgChargeTimeHours} hrs).`
        : hasPublicHubs
          ? `${input.city} has public fast-charging networks — prioritize scooters with fast charging or removable batteries.`
          : 'Without home parking, prioritize EVs with removable batteries so you can charge inside your apartment.',
    },
    monthlyCommuteNeed: safeCommute * 30,
  }
}

function formatChargeHoursLabel(hours: number): string {
  return hours < 1 ? `${Math.round(hours * 60)} min` : `${hours} hrs`
}
