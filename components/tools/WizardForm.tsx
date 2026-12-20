'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, BatteryCharging, CheckCircle2, RotateCcw } from 'lucide-react'
import { formatINR } from '@/lib/utils'
import type { HomeChargingType, WizardResult } from '@/lib/calculators'

type Step = 'commute' | 'budget' | 'city' | 'home' | 'result'

const STEPS: Array<{ id: Exclude<Step, 'result'>; label: string }> = [
  { id: 'commute', label: 'Commute' },
  { id: 'budget', label: 'Budget' },
  { id: 'city', label: 'City' },
  { id: 'home', label: 'Charging' },
]

const HOME_TYPES: Array<{ value: HomeChargingType; label: string; hint: string }> = [
  {
    value: 'independent',
    label: 'Independent house / villa',
    hint: 'Easy 5A/15A socket access right at your parking bay',
  },
  {
    value: 'apartment_with_parking',
    label: 'Apartment with reserved parking',
    hint: 'Can draw a charging point or use society EV meter',
  },
  {
    value: 'apartment_no_parking',
    label: 'Apartment without dedicated plug',
    hint: 'We will prioritize removable batteries & fast chargers',
  },
]

const PRIORITIES: Array<{ value: 'range' | 'value' | 'performance'; label: string }> = [
  { value: 'range', label: 'Max Real Range' },
  { value: 'value', label: 'Best Value' },
  { value: 'performance', label: 'Quick Pick-up' },
]

const QUICK_CITIES = ['Bengaluru', 'Mumbai', 'Delhi', 'Pune', 'Hyderabad', 'Chennai']

export default function WizardForm() {
  const [step, setStep] = useState<Step>('commute')
  const [commuteKm, setCommuteKm] = useState(25)
  const [budget, setBudget] = useState(145000)
  const [city, setCity] = useState('Bengaluru')
  const [homeType, setHomeType] = useState<HomeChargingType>('apartment_with_parking')
  const [priority, setPriority] = useState<'range' | 'value' | 'performance'>('range')
  const [cityError, setCityError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [result, setResult] = useState<WizardResult | null>(null)
  const [loading, setLoading] = useState(false)

  const stepHeadingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    stepHeadingRef.current?.focus()
  }, [step])

  async function submitWizard() {
    setSubmitError('')
    setLoading(true)
    try {
      const res = await fetch('/api/tools/wizard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commuteKm, budget, city, homeType, priority }),
      })
      const data = await res.json()
      if (!res.ok) {
        setSubmitError(data.error ?? 'Could not compute recommendations.')
      } else {
        setResult(data)
        setStep('result')
      }
    } catch {
      setSubmitError('Network error while matching EVs. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleCityNext() {
    if (!city.trim()) {
      setCityError('Please enter your city to check charging infrastructure.')
      return
    }
    setCityError('')
    setStep('home')
  }

  if (step === 'result' && result) {
    const compareSlugs = result.recommendations.slice(0, 2).map((r) => r.vehicleSlug).join(',')
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              ref={stepHeadingRef}
              tabIndex={-1}
              className="text-xl font-extrabold text-[var(--color-text-primary)] focus:outline-none"
            >
              Your Top 3 EV Matches in {city}
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              For {commuteKm} km/day ({result.monthlyCommuteNeed} km/month) · Budget {formatINR(budget)}
            </p>
          </div>
          {compareSlugs && (
            <Link
              href={`/compare?v=${compareSlugs}`}
              className="inline-flex min-h-11 items-center rounded-xl border border-[var(--color-accent-primary)] bg-white px-4 text-xs font-bold text-[var(--color-accent-primary)] hover:bg-[var(--color-accent-primary)] hover:text-white active:scale-95 transition-all"
            >
              Compare Top 2 Side-by-Side
            </Link>
          )}
        </div>

        {result.relaxedBudget && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-800">
            No high-speed EVs sit strictly below {formatINR(budget)}. Showing closest value matches.
          </div>
        )}

        <div className="space-y-4">
          {result.recommendations.map((rec, index) => (
            <article
              key={rec.vehicleSlug}
              className={`rounded-2xl border bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] ${
                index === 0
                  ? 'border-[var(--color-accent-primary)] ring-1 ring-[var(--color-accent-primary)]/20'
                  : 'border-[var(--color-border)]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-accent-primary)] border border-teal-200">
                      #{index + 1} Match
                    </span>
                    <span className="text-xs font-semibold text-[var(--color-text-secondary)]">{rec.brand}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-[var(--color-text-primary)]">
                    {rec.name}
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-3xl font-extrabold text-[var(--color-accent-primary)]">
                    {rec.fitScore}
                    <span className="text-sm font-normal text-[var(--color-text-secondary)]">/100</span>
                  </p>
                  <p className="text-[11px] font-semibold text-[var(--color-text-secondary)]">Fit score</p>
                </div>
              </div>

              <p className="mt-2.5 text-sm text-[var(--color-text-secondary)]">{rec.reasoning}</p>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-[var(--color-border)] bg-slate-50 p-3 text-xs">
                <div>
                  <p className="text-[var(--color-text-secondary)]">On-Road</p>
                  <p className="font-bold text-[var(--color-text-primary)]">{formatINR(rec.onRoadPrice)}</p>
                </div>
                <div>
                  <p className="text-[var(--color-text-secondary)]">Real Range</p>
                  <p className="font-bold text-[var(--color-text-primary)]">{rec.realWorldRange} km</p>
                </div>
                <div>
                  <p className="text-[var(--color-text-secondary)]">Petrol Saved</p>
                  <p className="font-bold text-emerald-700">+{formatINR(rec.monthlySavingsVsPetrol)}/mo</p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Link
                  href={`/vehicles/${rec.vehicleSlug}`}
                  className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-[var(--color-accent-highlight)] px-4 text-sm font-bold text-white active:scale-95 transition-transform"
                >
                  View Full Specs →
                </Link>
                <Link
                  href={`/tools/tco?vehicle=${rec.vehicleSlug}&km=${commuteKm}`}
                  className="flex min-h-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-slate-50 px-4 text-xs font-semibold text-[var(--color-text-primary)] active:scale-95 transition-transform"
                >
                  5-Yr Savings
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-4 text-sm">
          <BatteryCharging size={20} className="mt-0.5 shrink-0 text-[var(--color-accent-primary)]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[var(--color-text-primary)]">Charging Feasibility in {city}</p>
            <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
              {result.chargingFeasibility.recommendation}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setStep('commute')}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-white text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] active:scale-95"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Adjust my answers
        </button>
      </div>
    )
  }

  const currentIdx = STEPS.findIndex((s) => s.id === step)

  return (
    <div className="mx-auto max-w-lg space-y-5">
      <nav aria-label="Wizard progress">
        <ol className="grid grid-cols-4 gap-2">
          {STEPS.map((s, idx) => {
            const isCurrent = s.id === step
            const isDone = idx < currentIdx
            return (
              <li
                key={s.id}
                aria-current={isCurrent ? 'step' : undefined}
                className={`rounded-xl border px-2.5 py-2 text-center text-xs font-semibold transition-colors ${
                  isCurrent
                    ? 'border-[var(--color-accent-primary)] bg-teal-50 text-[var(--color-accent-primary)]'
                    : isDone
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-[var(--color-border)] bg-white text-[var(--color-text-secondary)]'
                }`}
              >
                <span className="inline-flex items-center gap-1">
                  {isDone && <CheckCircle2 size={12} aria-hidden="true" />}
                  {idx + 1}. {s.label}
                </span>
              </li>
            )
          })}
        </ol>
      </nav>

      {step === 'commute' && (
        <section className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm">
          <h2
            ref={stepHeadingRef}
            tabIndex={-1}
            className="text-lg font-bold text-[var(--color-text-primary)] focus:outline-none"
          >
            How far do you ride on an average day?
          </h2>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Include round-trip office, errands, and buffer.
          </p>

          <p className="my-5 text-4xl font-extrabold text-[var(--color-accent-primary)]">
            {commuteKm} km <span className="text-sm font-normal text-[var(--color-text-secondary)]">/ day</span>
          </p>

          <label htmlFor="wizard-commute" className="visually-hidden">
            Daily commute distance in kilometres
          </label>
          <input
            id="wizard-commute"
            type="range"
            min={5}
            max={100}
            step={5}
            value={commuteKm}
            onChange={(e) => setCommuteKm(Number(e.target.value))}
            className="mb-6 w-full accent-[var(--color-accent-primary)]"
          />

          <div className="mb-6 flex flex-wrap gap-2">
            {[15, 25, 40, 60].map((km) => (
              <button
                key={km}
                type="button"
                onClick={() => setCommuteKm(km)}
                className={`min-h-11 rounded-xl border px-3.5 text-xs font-semibold active:scale-95 ${
                  commuteKm === km
                    ? 'border-[var(--color-accent-primary)] bg-teal-50 text-[var(--color-accent-primary)]'
                    : 'border-[var(--color-border)] bg-slate-50 text-[var(--color-text-secondary)]'
                }`}
              >
                {km} km
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setStep('budget')}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-accent-highlight)] font-bold text-white active:scale-95 transition-transform"
          >
            Next: Budget <ArrowRight size={16} aria-hidden="true" />
          </button>
        </section>
      )}

      {step === 'budget' && (
        <section className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm">
          <h2
            ref={stepHeadingRef}
            tabIndex={-1}
            className="text-lg font-bold text-[var(--color-text-primary)] focus:outline-none"
          >
            What is your maximum on-road budget?
          </h2>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            On-road includes RTO &amp; insurance before state rebates.
          </p>

          <p className="my-5 text-4xl font-extrabold text-[var(--color-accent-primary)]">
            {formatINR(budget)}
          </p>

          <label htmlFor="wizard-budget" className="visually-hidden">
            On-road budget in INR
          </label>
          <input
            id="wizard-budget"
            type="range"
            min={85000}
            max={220000}
            step={5000}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="mb-6 w-full accent-[var(--color-accent-primary)]"
          />

          <div className="mb-6 flex flex-wrap gap-2">
            {[100000, 130000, 150000, 175000].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setBudget(val)}
                className={`min-h-11 rounded-xl border px-3 text-xs font-semibold active:scale-95 ${
                  budget === val
                    ? 'border-[var(--color-accent-primary)] bg-teal-50 text-[var(--color-accent-primary)]'
                    : 'border-[var(--color-border)] bg-slate-50 text-[var(--color-text-secondary)]'
                }`}
              >
                {formatINR(val)}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep('commute')}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--color-border)] px-4 text-sm font-semibold text-[var(--color-text-secondary)] active:scale-95"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span className="visually-hidden">Previous step</span>
            </button>
            <button
              type="button"
              onClick={() => setStep('city')}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--color-accent-highlight)] font-bold text-white active:scale-95 transition-transform"
            >
              Next: City <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {step === 'city' && (
        <section className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm">
          <h2
            ref={stepHeadingRef}
            tabIndex={-1}
            className="text-lg font-bold text-[var(--color-text-primary)] focus:outline-none"
          >
            Which city will you ride in?
          </h2>
          <p className="mt-1 mb-4 text-xs text-[var(--color-text-secondary)]">
            Used to evaluate public fast-charging density.
          </p>

          <label htmlFor="wizard-city" className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]">
            City name
          </label>
          <input
            id="wizard-city"
            type="text"
            value={city}
            onChange={(e) => {
              setCity(e.target.value)
              if (cityError) setCityError('')
            }}
            aria-invalid={Boolean(cityError)}
            aria-describedby={cityError ? 'wizard-city-error' : undefined}
            placeholder="e.g. Bengaluru, Mumbai, Pune"
            enterKeyHint="next"
            className="min-h-12 w-full rounded-xl border border-[var(--color-border)] bg-slate-50 px-3.5 text-base text-[var(--color-text-primary)]"
          />
          {cityError && (
            <p id="wizard-city-error" role="alert" className="mt-2 text-xs font-medium text-rose-700">
              {cityError}
            </p>
          )}

          <div className="my-4 flex flex-wrap gap-2">
            {QUICK_CITIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCity(c)
                  setCityError('')
                }}
                className={`min-h-11 rounded-xl border px-3 text-xs font-semibold active:scale-95 ${
                  city.toLowerCase() === c.toLowerCase()
                    ? 'border-[var(--color-accent-primary)] bg-teal-50 text-[var(--color-accent-primary)]'
                    : 'border-[var(--color-border)] bg-slate-50 text-[var(--color-text-secondary)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep('budget')}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--color-border)] px-4 text-sm font-semibold text-[var(--color-text-secondary)] active:scale-95"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span className="visually-hidden">Previous step</span>
            </button>
            <button
              type="button"
              onClick={handleCityNext}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--color-accent-highlight)] font-bold text-white active:scale-95 transition-transform"
            >
              Next: Charging <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {step === 'home' && (
        <section className="rounded-2xl border border-[var(--color-border)] bg-white p-6 space-y-5 shadow-sm">
          <h2
            ref={stepHeadingRef}
            tabIndex={-1}
            className="text-lg font-bold text-[var(--color-text-primary)] focus:outline-none"
          >
            Parking &amp; priority check
          </h2>

          <fieldset className="space-y-2.5">
            <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
              Where do you park overnight?
            </legend>
            {HOME_TYPES.map(({ value, label, hint }) => (
              <label
                key={value}
                className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                  homeType === value
                    ? 'border-[var(--color-accent-primary)] bg-teal-50/50'
                    : 'border-[var(--color-border)] bg-slate-50/40'
                }`}
              >
                <input
                  type="radio"
                  name="homeType"
                  value={value}
                  checked={homeType === value}
                  onChange={() => setHomeType(value)}
                  className="mt-1 h-4 w-4 accent-[var(--color-accent-primary)]"
                />
                <span>
                  <span className="block text-sm font-semibold text-[var(--color-text-primary)]">
                    {label}
                  </span>
                  <span className="block text-xs text-[var(--color-text-secondary)]">{hint}</span>
                </span>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
              What matters most?
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {PRIORITIES.map((p) => (
                <label
                  key={p.value}
                  className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-2 text-center text-xs font-semibold ${
                    priority === p.value
                      ? 'border-[var(--color-accent-primary)] bg-teal-50 text-[var(--color-accent-primary)]'
                      : 'border-[var(--color-border)] bg-slate-50 text-[var(--color-text-secondary)]'
                  }`}
                >
                  <input
                    type="radio"
                    name="priority"
                    value={p.value}
                    checked={priority === p.value}
                    onChange={() => setPriority(p.value)}
                    className="visually-hidden"
                  />
                  {p.label}
                </label>
              ))}
            </div>
          </fieldset>

          {submitError && (
            <p role="alert" className="text-xs font-medium text-rose-700">
              {submitError}
            </p>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep('city')}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--color-border)] px-4 text-sm font-semibold text-[var(--color-text-secondary)] active:scale-95"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span className="visually-hidden">Previous step</span>
            </button>
            <button
              type="button"
              onClick={submitWizard}
              disabled={loading}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--color-accent-highlight)] font-bold text-white active:scale-95 transition-transform disabled:opacity-60"
            >
              {loading ? 'Scoring EVs…' : 'Show My Top 3 EVs →'}
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
