"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CarouselSlide {
  src: string;
  alt: string;
  label: string;
  caption: string;
  badge?: string;
}

interface ProductCarouselProps {
  ariaLabel: string;
  slides: CarouselSlide[];
  aspectClass?: string;
  priorityFirst?: boolean;
  sizes?: string;
  autoPlayMs?: number;
  showCaptionOverlay?: boolean;
  onSlideChange?: (index: number) => void;
}

export function ProductCarousel({
  ariaLabel,
  slides,
  aspectClass = "aspect-[16/10]",
  priorityFirst = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  autoPlayMs,
  showCaptionOverlay = true,
  onSlideChange,
}: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const onSlideChangeRef = useRef(onSlideChange);
  const [settledIndex, setSettledIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    onSlideChangeRef.current = onSlideChange;
  }, [onSlideChange]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || slides.length === 0) return;
      const wrapped = ((index % slides.length) + slides.length) % slides.length;
      const targetLeft = wrapped * track.clientWidth;
      track.scrollTo({ left: targetLeft });
      activeIndexRef.current = wrapped;
      setActiveIndex(wrapped);
      setSettledIndex(wrapped);
      onSlideChangeRef.current?.(wrapped);
    },
    [slides.length]
  );

  // Sync active slide when user swipes/scrolls natively
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!track.clientWidth) return;
        const idx = Math.round(track.scrollLeft / track.clientWidth);
        const clamped = Math.max(0, Math.min(slides.length - 1, idx));
        if (activeIndexRef.current !== clamped) {
          activeIndexRef.current = clamped;
          setActiveIndex(clamped);
          onSlideChangeRef.current?.(clamped);
        }
      });

      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (!track.clientWidth) return;
        const idx = Math.round(track.scrollLeft / track.clientWidth);
        const clamped = Math.max(0, Math.min(slides.length - 1, idx));
        setSettledIndex(clamped);
      }, 140);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
      track.removeEventListener("scroll", handleScroll);
    };
  }, [slides.length]);

  // Optional auto-play with explicit pause control (respects reduced motion)
  useEffect(() => {
    if (!autoPlayMs || slides.length < 2 || isPaused || isHovered) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      scrollToSlide(activeIndex + 1);
    }, autoPlayMs);

    return () => clearInterval(timer);
  }, [autoPlayMs, slides.length, isPaused, isHovered, activeIndex, scrollToSlide]);

  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group"
    >
      {/* Visual Frame */}
      <div className="relative rounded-2xl overflow-hidden bg-[#F7F7F7] border border-[#EBEBEB]">
        {/* Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Slides"
          className="carousel-track focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
        >
          {slides.map((slide, idx) => (
            <div
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${slides.length}`}
              className={cn("relative flex-[0_0_100%] snap-center", aspectClass)}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={priorityFirst && idx === 0}
                loading={priorityFirst && idx === 0 ? undefined : "lazy"}
                sizes={sizes}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.015]"
              />
              {showCaptionOverlay && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none"
                />
              )}
            </div>
          ))}
        </div>

        {/* Top Badge + Slide Counter */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none z-10">
          {currentSlide?.badge ? (
            <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-semibold text-[#222222] shadow-sm inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#008A05]" aria-hidden="true" />
              {currentSlide.badge}
            </span>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-1.5 pointer-events-auto">
            {autoPlayMs && slides.length > 1 && (
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                className="w-8 h-8 rounded-full bg-white/95 hover:bg-white text-[#222222] shadow-sm flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            )}
            {slides.length > 1 && (
              <span className="bg-black/65 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
                {activeIndex + 1} / {slides.length}
              </span>
            )}
          </div>
        </div>

        {/* Prev / Next Controls */}
        {slides.length > 1 && (
          <div className="absolute inset-y-0 inset-x-2.5 flex items-center justify-between pointer-events-none z-10">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous slide"
              className="pointer-events-auto w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#222222] shadow-airbnb-soft border border-[#EBEBEB] flex items-center justify-center transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next slide"
              className="pointer-events-auto w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#222222] shadow-airbnb-soft border border-[#EBEBEB] flex items-center justify-center transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Caption Overlay */}
        {showCaptionOverlay && currentSlide && (
          <div className="absolute bottom-3 left-3.5 right-3.5 z-10 pointer-events-none text-white">
            <div className="text-xs font-bold leading-snug drop-shadow-sm">
              {currentSlide.label}
            </div>
            <div className="text-[11px] text-white/90 leading-snug line-clamp-1 drop-shadow-sm">
              {currentSlide.caption}
            </div>
          </div>
        )}
      </div>

      {/* Slide Markers (Non-Color-Only Active State via Width Pill) */}
      {slides.length > 1 && (
        <nav
          aria-label={`Choose ${ariaLabel} slide`}
          className="mt-2.5 flex items-center justify-center gap-1.5"
        >
          {slides.map((slide, idx) => {
            const isCurrent = activeIndex === idx;
            return (
              <button
                key={slide.src}
                type="button"
                aria-label={`Go to slide ${idx + 1}: ${slide.label}`}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => scrollToSlide(idx)}
                className="p-1.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300",
                    isCurrent
                      ? "w-6 bg-[#222222]"
                      : "w-2 bg-[#DDDDDD] hover:bg-[#6A6A6A]"
                  )}
                />
              </button>
            );
          })}
        </nav>
      )}

      {/* Visually Hidden Polite Live Region */}
      <p className="sr-only" role="status" aria-live="polite">
        {settledIndex !== null
          ? `Slide ${settledIndex + 1} of ${slides.length}: ${slides[settledIndex]?.label ?? ""}`
          : ""}
      </p>
    </div>
  );
}
