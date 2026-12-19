import { FaCalendarCheck, FaCog, FaRegStar } from 'react-icons/fa';
import { SlantedPhotoPair } from '@/components/ui/SlantedPhotoPair';
import type { AboutHighlight, AboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: AboutUsData;
}

function renderHighlightIcon(icon: AboutHighlight['icon']) {
  switch (icon) {
    case 'planning':
      return <FaCalendarCheck className="h-9 w-9 text-[var(--color-accent-pink)]" />;
    case 'execution':
      return <FaCog className="h-9 w-9 text-[var(--color-primary)]" />;
    case 'memorable':
      return <FaRegStar className="h-9 w-9 text-[var(--color-accent-pink)]" />;
  }
}

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section
      id="about"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column: Slanted Photo Pair with Gradient Corner Ribbons */}
          <div className="lg:col-span-6">
            <SlantedPhotoPair
              leftImage={data.mainImage}
              leftAlt={data.mainImageAlt}
              rightImage={data.insetImage}
              rightAlt={data.insetImageAlt}
            />
          </div>

          {/* Right Column: Eyebrow, Gradient Italic Accent Heading, Description, 3 Highlights */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#ffb300] to-[#d81b60]" />
              <span className="text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-[var(--color-heading)]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="text-[34px] sm:text-[40px] lg:text-[44px] font-extrabold leading-[1.15] tracking-tight text-[var(--color-heading)]">
              <span className="block">{data.titleLine1}</span>
              <span className="block italic gradient-text-accent">
                {data.titleAccent}
              </span>
            </h2>

            <p className="text-base sm:text-[18px] text-[var(--color-text)] leading-[1.7]">
              {data.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-border)] pt-2">
              {data.highlights.map((item, idx) => (
                <div
                  key={`${item.label}-${idx}`}
                  className="flex items-center gap-3 py-3 sm:py-0 sm:px-4 first:pl-0 last:pr-0"
                >
                  <div className="shrink-0">
                    {renderHighlightIcon(item.icon)}
                  </div>
                  <span className="text-sm sm:text-[15px] font-bold text-[var(--color-heading)] leading-snug">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
