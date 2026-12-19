import Image from 'next/image';
import type { PartnersData } from '@/types/templates.types';

interface PartnersProps {
  data: PartnersData;
}

export function Partners({ data }: PartnersProps) {
  return (
    <section
      id="sponsors"
      className="w-full overflow-hidden dark-purple-surface py-8 lg:py-14 text-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-3">
            <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#ffb300] to-[#e91e63]" />
            <span className="text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-white/95">
              {data.eyebrow}
            </span>
            <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#e91e63] to-[#9c27b0]" />
          </div>

          <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-extrabold italic leading-tight tracking-tight text-white">
            <span>{data.titleLight} </span>
            <span className="bg-gradient-to-r from-[#e91e63] via-[#ff6b35] to-[#ffb300] bg-clip-text text-transparent">
              {data.titleAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-white/85">{data.subtitle}</p>
        </div>

        {/* 2x5 Sponsor Logo Image Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {data.items.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex h-24 items-center justify-center rounded-2xl bg-white px-5 py-3 shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <Image
                src={partner.logo}
                alt={partner.alt}
                width={180}
                height={64}
                unoptimized
                className="h-11 sm:h-12 w-auto max-w-[90%] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
