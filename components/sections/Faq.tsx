'use client';

import { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { SlantedPhotoPair } from '@/components/ui/SlantedPhotoPair';
import type { FaqData } from '@/types/templates.types';

interface FaqProps {
  data: FaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Heading + Slanted Photo Pair */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#ffb300] to-[#d81b60]" />
                <span className="text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-[var(--color-heading)]">
                  {data.eyebrow}
                </span>
              </div>

              <h2 className="text-[34px] sm:text-[40px] lg:text-[42px] font-extrabold leading-[1.15] tracking-tight text-[var(--color-heading)]">
                <span className="block">{data.titleLine1}</span>
                <span className="block italic gradient-text-accent">
                  {data.titleAccent}
                </span>
              </h2>

              <p className="text-base sm:text-[18px] text-[var(--color-text-muted)] leading-[1.7]">
                {data.subtitle}
              </p>
            </div>

            <SlantedPhotoPair
              leftImage={data.topImage}
              leftAlt={data.topImageAlt}
              rightImage={data.bottomImage}
              rightAlt={data.bottomImageAlt}
              compact
            />
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 space-y-3.5">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`${item.question}-${idx}`}
                  className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className={`w-full flex items-center justify-between gap-4 px-6 py-4 text-left text-base sm:text-[18px] font-bold transition-colors ${
                      isOpen
                        ? 'bg-gradient-to-r from-[#5b1184] via-[#9c1d7e] to-[#d81b60] text-white'
                        : 'bg-white text-[var(--color-heading)] hover:bg-[var(--color-bg-soft)]'
                    }`}
                  >
                    <span>{item.question}</span>
                    <span className="shrink-0">
                      {isOpen ? (
                        <FaChevronUp className="h-5 w-5 text-white" />
                      ) : (
                        <FaChevronDown className="h-5 w-5 text-[var(--color-text-muted)]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 py-4 text-[15px] sm:text-base text-[var(--color-text)] leading-[1.7] bg-[var(--color-bg-soft)]/70">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
