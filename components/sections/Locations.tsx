import { FaChevronRight, FaMapMarkerAlt } from 'react-icons/fa';
import type { LocationsData } from '@/types/templates.types';

interface LocationsProps {
  data: LocationsData;
}

export function Locations({ data }: LocationsProps) {
  return (
    <section
      id="locations"
      className="w-full overflow-hidden bg-[var(--color-bg-soft)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[2.5px] w-8 bg-[var(--color-accent)]" />
            <FaMapMarkerAlt className="h-5 w-5 text-[var(--color-accent-pink)]" />
            <span className="text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-[var(--color-heading)]">
              {data.eyebrow}
            </span>
            <span className="h-[2.5px] w-8 bg-[var(--color-accent)]" />
          </div>

          <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold leading-tight tracking-tight text-[var(--color-heading)]">
            <span>{data.titleDark} </span>
            <span className="gradient-text-accent">{data.titleAccent}</span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
            {data.subtitle}
          </p>
        </div>

        {/* 5-Column City Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-3">
          {data.cities.map((city, idx) => (
            <a
              key={`${city.name}-${idx}`}
              href={city.url}
              className="group flex items-center justify-between gap-2 py-1 text-sm sm:text-[15px] font-medium text-[var(--color-heading)] hover:text-[var(--color-primary)] transition-colors"
            >
              <span className="flex items-center gap-2 truncate">
                <FaMapMarkerAlt className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <span className="truncate">
                  {data.prefix} {city.name}
                </span>
              </span>
              <FaChevronRight className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
