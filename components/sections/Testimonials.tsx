'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import {
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
  FaQuoteRight,
  FaStar,
} from 'react-icons/fa';
import type { TestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: TestimonialsData;
}

function renderCompanyBadge(index: number) {
  const idx = index % 4;
  if (idx === 0) {
    return (
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gradient-to-br from-[#2563eb] via-[#9333ea] to-[#ec4899] text-[10px] font-black text-white">
        T
      </span>
    );
  }
  if (idx === 1) {
    return (
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gradient-to-br from-[#e11d48] to-[#9333ea] text-[10px] font-black text-white">
        A
      </span>
    );
  }
  if (idx === 2) {
    return (
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gradient-to-br from-[#9333ea] to-[#ec4899] text-white">
        <FaPlay className="h-2.5 w-2.5 ml-0.5" />
      </span>
    );
  }
  return (
    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gradient-to-br from-[#f59e0b] to-[#d81b60] text-[10px] font-black text-white">
      V
    </span>
  );
}

export function Testimonials({ data }: TestimonialsProps) {
  const items = data.items;
  const visibleCount = 3;
  const hasSlider = items.length > visibleCount;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: hasSlider,
    align: 'start',
    slidesToScroll: 1,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) {
      return;
    }
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-3">
            <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#ffb300] to-[#e91e63]" />
            <span className="text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-[var(--color-heading)]">
              {data.eyebrow}
            </span>
            <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#e91e63] to-[#9c27b0]" />
          </div>

          <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-extrabold italic leading-tight tracking-tight text-[var(--color-heading)]">
            <span>{data.titleDark} </span>
            <span className="bg-gradient-to-r from-[#e91e63] via-[#ff6b35] to-[#ffb300] bg-clip-text text-transparent">
              {data.titleAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
            {data.subtitle}
          </p>
        </div>

        {/* Embla Slider Wrapper */}
        <div className="relative px-0 md:px-10">
          {hasSlider && (
            <>
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous testimonial"
                className="hidden md:inline-flex absolute left-0 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full bg-white border border-[#e3d2f3] text-[var(--color-heading)] shadow-md hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-colors"
              >
                <FaChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next testimonial"
                className="hidden md:inline-flex absolute right-0 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full bg-white border border-[#e3d2f3] text-[var(--color-heading)] shadow-md hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-colors"
              >
                <FaChevronRight className="h-4 w-4" />
              </button>
            </>
          )}

          <div ref={emblaRef} className="overflow-hidden py-3">
            <div className="flex -ml-5">
              {items.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="pl-5 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%] min-w-0"
                >
                  <div className="relative h-full overflow-hidden flex flex-col justify-between rounded-2xl border border-[#efe7f6] bg-white p-6 pt-9 shadow-[0_10px_30px_rgba(31,6,48,0.08)]">
                    {/* Top-Left Purple/Magenta Curved Wave Accent */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 180 56"
                      className="pointer-events-none absolute top-0 left-0 h-11 w-44"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient
                          id={`testi-wave-${idx}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#7b1fa2" />
                          <stop offset="100%" stopColor="#e91e63" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,0 L180,0 C115,6 52,18 0,56 Z"
                        fill={`url(#testi-wave-${idx})`}
                      />
                    </svg>

                    <FaQuoteRight
                      aria-hidden="true"
                      className="absolute right-5 top-5 h-8 w-8 text-[#f4a6d7]"
                    />

                    <div>
                      <p className="text-[15px] sm:text-base text-[var(--color-text)] leading-[1.68]">
                        {item.quote}
                      </p>

                      <div className="mt-4 flex items-center gap-1.5">
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <FaStar
                            key={`star-${idx}-${sIdx}`}
                            className="h-5 w-5 text-[var(--color-accent)]"
                          />
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#efe7f6] flex items-center gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#e3d2f3] shadow-sm">
                        <Image
                          src={item.avatar}
                          alt={item.avatarAlt}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-base sm:text-[17px] font-bold text-[var(--color-heading)] truncate">
                          {item.name}
                        </div>
                        <div className="text-xs sm:text-sm text-[var(--color-text-muted)] truncate">
                          {item.role}
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--color-heading)] truncate">
                          {renderCompanyBadge(idx)}
                          <span className="truncate">{item.company}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Prev/Next + Pagination Dots */}
          {hasSlider && (
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous testimonial"
                className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#e3d2f3] text-[var(--color-heading)] shadow-sm"
              >
                <FaChevronLeft className="h-3 w-3" />
              </button>

              <div className="flex items-center gap-2">
                {items.map((item, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={`dot-${item.name}-${idx}`}
                      type="button"
                      aria-label={`Go to testimonial ${idx + 1}`}
                      onClick={() => emblaApi?.scrollTo(idx)}
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        isActive
                          ? 'bg-[#8e24aa]'
                          : 'bg-[#d8c2ee] hover:bg-[#b896dc]'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next testimonial"
                className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#e3d2f3] text-[var(--color-heading)] shadow-sm"
              >
                <FaChevronRight className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
