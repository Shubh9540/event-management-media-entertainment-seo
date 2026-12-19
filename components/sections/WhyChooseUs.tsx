import { FaAward, FaCogs, FaLightbulb, FaUsersCog } from 'react-icons/fa';
import { SlantedPhotoPair } from '@/components/ui/SlantedPhotoPair';
import type {
  WhyChooseUsData,
  WhyChooseUsFeature,
} from '@/types/templates.types';

interface WhyChooseUsProps {
  data: WhyChooseUsData;
}

function renderWhyIcon(icon: WhyChooseUsFeature['icon']) {
  switch (icon) {
    case 'team':
      return <FaAward className="h-6 w-6 text-white" />;
    case 'concepts':
      return <FaLightbulb className="h-6 w-6 text-white" />;
    case 'execution':
      return <FaCogs className="h-6 w-6 text-white" />;
    case 'client':
      return <FaUsersCog className="h-6 w-6 text-white" />;
  }
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="why-choose-us"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column: Heading + 2x2 Feature Grid */}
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
              {data.subtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 pt-2">
              {data.features.map((feat, idx) => (
                <div
                  key={`${feat.title}-${idx}`}
                  className={`flex items-start gap-3.5 ${
                    idx % 2 === 1
                      ? 'sm:pl-6 sm:border-l sm:border-[var(--color-border)]'
                      : 'sm:pr-6'
                  }`}
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#9c27b0] to-[#d81b60] shadow-md">
                    {renderWhyIcon(feat.icon)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--color-heading)]">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-text-muted)] leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Slanted Photo Pair */}
          <div className="lg:col-span-6">
            <SlantedPhotoPair
              leftImage={data.topImage}
              leftAlt={data.topImageAlt}
              rightImage={data.bottomImage}
              rightAlt={data.bottomImageAlt}
              variant="overlap"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
