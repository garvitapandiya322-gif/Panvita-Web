'use client'

import { useState } from 'react'
import Image from 'next/image'

interface Props {
  src?: string
  alt: string
  category: 'scooter' | 'motorcycle' | 'moped'
  accentHex?: string
  brand: string
  model: string
  priority?: boolean
  sizes?: string
  className?: string
}

export default function VehicleVisual({
  src,
  alt,
  category,
  accentHex = '#0F766E',
  brand,
  model,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 400px',
  className = '',
}: Props) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src && !failed)

  if (showImage && src) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#EAECEF] ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          onError={() => setFailed(true)}
        />
      </div>
    )
  }

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden bg-[#F8FAFC] ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 220 120"
        className="relative h-28 w-48"
        aria-hidden="true"
      >
        <circle cx="56" cy="88" r="18" fill="none" stroke="#475569" strokeWidth="6" />
        <circle cx="56" cy="88" r="6" fill={accentHex} />
        <circle cx="164" cy="88" r="18" fill="none" stroke="#475569" strokeWidth="6" />
        <circle cx="164" cy="88" r="6" fill={accentHex} />
        <path
          d={
            category === 'motorcycle'
              ? 'M56 88 L88 52 L134 50 L164 88 M92 52 L116 78 L148 64'
              : 'M44 64 C56 54, 88 54, 102 68 L138 68 L152 38 L164 88'
          }
          fill="none"
          stroke="#1E293B"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="absolute bottom-2.5 left-3 rounded bg-white/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600 border border-slate-200">
        {brand} · {model}
      </span>
    </div>
  )
}
