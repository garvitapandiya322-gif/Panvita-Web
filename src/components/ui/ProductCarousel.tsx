"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { showcaseBlurMap } from "@/data/showcase-blur";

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
  showCaptionBarBelow?: boolean;
  onSlideChange?: (index: number) => void;
}

export function ProductCarousel({
  ariaLabel,
  slides,
  aspectClass = "aspect-[16/9]",
  priorityFirst = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  autoPlayMs,
  showCaptionOverlay = false,
  showCaptionBarBelow = false,
  onSlideChange,
}: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);
  const activeIndexRef = useRef(0);
  const onSlideChangeRef = useRef(onSlideChange);
  const [settledIndex, setSettledIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    onSlideChangeRef.current = onSlideChange;
  }, [onSlideChange]);

  const markVisited = useCallback((index: number) => {
    setVisitedIndices((prev) => (prev.includes(index) ? prev : [...prev, index]));
  }, []);

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || slides.length === 0) return;
      const wrapped = ((index % slides.length) + slides.length) % slides.length;
      const targetLeft = wrapped * track.clientWidth;
      track.scrollTo({ left: targetLeft });
      activeIndexRef.current = wrapped;
      setActiveIndex(wrapped);
      markVisited(wrapped);
      setSettledIndex(wrapped);
      onSlideChangeRef.current?.(wrapped);
    },
    [slides.length, markVisited]
  );

  // Sync dot indicator with horizontal swipe / trackpad scrolling (rAF-throttled)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (track.clientWidth === 0) return;
        const idx = Math.round(track.scrollLeft / track.clientWidth);
        const clamped = Math.max(0, Math.min(idx, slides.length - 1));
        if (clamped !== activeIndexRef.current) {
          activeIndexRef.current = clamped;
          setActiveIndex(clamped);
          markVisited(clamped);
          setSettledIndex(clamped);
          onSlideChangeRef.current?.(clamped);
        }
      });
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", handleScroll);
    };
  }, [slides.length, markVisited]);

  // Respect prefers-reduced-motion before starting auto-advance
  useEffect(() => {
    if (!autoPlayMs || slides.length <= 1 || isPaused || isHovered) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      const next = (activeIndex + 1) % slides.length;
      scrollToSlide(next);
    }, autoPlayMs);

    return () => clearInterval(timer);
  }, [autoPlayMs, slides.length, isPaused, isHovered, activeIndex, scrollToSlide]);

  const currentSlide = slides[activeIndex] ?? slides[0];

  const shouldMountSlideImage = (idx: number) => {
    if (slides.length <= 2) return true;
    const prevIdx = (activeIndex - 1 + slides.length) % slides.length;
    const nextIdx = (activeIndex + 1) % slides.length;
    return (
      idx === activeIndex ||
      idx === prevIdx ||
      idx === nextIdx ||
      visitedIndices.includes(idx)
    );
  };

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
          {slides.map((slide, idx) => {
            const blurData = showcaseBlurMap[slide.src];
            const mounted = shouldMountSlideImage(idx);
            const isHeroLcp = priorityFirst && idx === 0;

            return (
              <div
                key={slide.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${slides.length}`}
                className={cn("relative flex-[0_0_100%] snap-center", aspectClass)}
              >
                {mounted ? (
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={isHeroLcp}
                    fetchPriority={isHeroLcp ? "high" : "auto"}
                    loading={isHeroLcp ? "eager" : "lazy"}
                    decoding={isHeroLcp ? "sync" : "async"}
                    placeholder={blurData ? "blur" : "empty"}
                    blurDataURL={blurData}
                    sizes={sizes}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.01]"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-full h-full bg-[#F7F7F7] bg-cover bg-center"
                    style={
                      blurData
                        ? {
                            backgroundImage: `url("${blurData}")`,
                            filter: "blur(10px)",
                            transform: "scale(1.04)",
                          }
                        : undefined
                    }
                  />
                )}

                {showCaptionOverlay && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Top Controls (Badge only when showCaptionOverlay is true; Slide Counter always tidy) */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none z-10">
          {showCaptionOverlay && currentSlide?.badge ? (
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
              <span className="bg-black/65 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 rounded-full tabular-nums">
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

        {/* Caption Overlay (opt-in only for raw photos) */}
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

      {/* Optional Clean Caption Strip Below Frame (Never obscures artwork) */}
      {showCaptionBarBelow && currentSlide && (
        <div className="mt-2.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
          <span className="font-semibold text-[#222222]">{currentSlide.label}</span>
          <span className="text-[#6A6A6A] line-clamp-1">{currentSlide.caption}</span>
        </div>
      )}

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
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {settledIndex !== null && currentSlide
          ? `Slide ${settledIndex + 1} of ${slides.length}: ${currentSlide.label}`
          : ""}
      </div>
    </div>
  );
}
