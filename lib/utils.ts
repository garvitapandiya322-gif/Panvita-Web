import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge Tailwind classes safely (shadcn/ui convention) */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format a number as Indian Rupees: ₹1,23,456 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount))
}

/** Format a number as Indian Rupees in short form: ₹1.23L or ₹45K */
export function formatINRShort(amount: number): string {
  if (amount >= 100_000) {
    return `₹${(amount / 100_000).toFixed(2)}L`
  }
  if (amount >= 1_000) {
    return `₹${(amount / 1_000).toFixed(0)}K`
  }
  return `₹${Math.round(amount)}`
}

/** Format km range: "110 km" */
export function formatKm(km: number): string {
  return `${Math.round(km)} km`
}

/** Format charging time: "4.5 hrs" or "45 min" */
export function formatChargeTime(hours: number): string {
  if (hours < 1) {
    return `${Math.round(hours * 60)} min`
  }
  return `${Number(hours.toFixed(1))} hrs`
}

/** Format motor power: watts → kW if ≥1000 */
export function formatPower(watts: number): string {
  if (watts >= 1000) {
    return `${(watts / 1000).toFixed(1)} kW`
  }
  return `${watts} W`
}

/**
 * Derive confidence tier from review/rider report count.
 * Low = <50, Medium = 50–199, High = 200+
 */
export function getConfidenceTier(reviewCount: number): 'Low' | 'Medium' | 'High' {
  if (reviewCount >= 200) return 'High'
  if (reviewCount >= 50) return 'Medium'
  return 'Low'
}

/** Slugify a string for URLs */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

/** Escape '<' in serialized JSON-LD payloads to prevent script tag injection */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** Escape regex metacharacters in user-supplied search strings */
export function escapeRegExp(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
