import Image from 'next/image';
import {
  FaBriefcase,
  FaBullhorn,
  FaMicrophoneAlt,
  FaRing,
  FaVideo,
} from 'react-icons/fa';
import type { ServiceItem, ServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: ServicesData;
}

function renderServiceIcon(icon: ServiceItem['icon']) {
  switch (icon) {
    case 'corporate':
      return <FaBriefcase className="h-6 w-6 text-white" />;
    case 'social':
      return <FaRing className="h-6 w-6 text-white" />;
    case 'live':
      return <FaMicrophoneAlt className="h-6 w-6 text-white" />;
    case 'media':
      return <FaVideo className="h-6 w-6 text-white" />;
    case 'brand':
      return <FaBullhorn className="h-6 w-6 text-white" />;
  }
}

export function Services({ data }: ServicesProps) {
  return (
    <section
      id="services"
      className="w-full overflow-hidden dark-purple-surface py-8 lg:py-14 text-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2.5px] w-8 bg-[var(--color-accent)]" />
            <span className="text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-white/90">
              {data.eyebrow}
            </span>
            <span className="h-[2.5px] w-8 bg-[var(--color-accent)]" />
          </div>

          <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold leading-tight tracking-tight text-white">
            <span>{data.titleDark} </span>
            <span className="text-[var(--color-accent-pink)]">
              {data.titleAccent}
            </span>
          </h2>
        </div>

        {/* 5 Service Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.items.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="group flex flex-col rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-sm overflow-hidden text-center transition-all hover:border-pink-400/60 hover:bg-white/[0.1]"
            >
              <div className="relative h-36 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 -mt-7 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#9c27b0] to-[#d81b60] border-2 border-[#2b0740] shadow-lg">
                {renderServiceIcon(item.icon)}
              </div>

              <div className="px-3.5 pt-2.5 pb-5 flex-1 flex flex-col">
                <h3 className="text-base sm:text-[17px] font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
