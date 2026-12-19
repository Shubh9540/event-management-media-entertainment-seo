'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  FaCalendarCheck,
  FaPlayCircle,
  FaTrophy,
  FaUsers,
} from 'react-icons/fa';
import type {
  AchievementItem,
  AchievementsData,
} from '@/types/templates.types';

interface AchievementsProps {
  data: AchievementsData;
}

function renderAchievementIcon(icon: AchievementItem['icon']) {
  switch (icon) {
    case 'events':
      return <FaCalendarCheck className="h-8 w-8 text-white" />;
    case 'clients':
      return <FaUsers className="h-8 w-8 text-white" />;
    case 'awards':
      return <FaTrophy className="h-8 w-8 text-white" />;
    case 'experience':
      return <FaPlayCircle className="h-8 w-8 text-white" />;
  }
}

function AnimatedStatValue({
  value,
  started,
}: {
  value: string;
  started: boolean;
}) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!started || target === 0) {
      return;
    }

    let rafId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, target]);

  if (!match) {
    return <span>{value}</span>;
  }

  return (
    <span>
      {started ? display : 0}
      {suffix}
    </span>
  );
}

export function Achievements({ data }: AchievementsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="relative w-full overflow-hidden bg-[#0c0216] py-10 lg:py-16 text-white"
    >
      <Image
        src={data.backgroundImage}
        alt={data.backgroundImageAlt}
        fill
        unoptimized
        className="object-cover object-center opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0b0214]/92 via-[#19042b]/82 to-[#0b0214]/90"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-3">
            <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#ffb300] to-[#e91e63]" />
            <span className="text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-white">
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

        {/* 4 Open Columns with Vertical Dividers, Gradient Icon Borders & Bottom Accent Bars */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-y-0 lg:divide-x lg:divide-white/25">
          {data.items.map((stat, idx) => (
            <div
              key={`${stat.label}-${idx}`}
              className="flex flex-col items-center justify-center px-4 py-2 text-center"
            >
              <div className="mb-4 rounded-2xl bg-gradient-to-br from-[#e91e63] via-[#9c27b0] to-[#ffb300] p-[2.5px] shadow-[0_0_24px_rgba(233,30,99,0.35)]">
                <div className="flex h-16 w-16 items-center justify-center rounded-[14px] bg-[#130322]">
                  {renderAchievementIcon(stat.icon)}
                </div>
              </div>

              <div className="text-4xl sm:text-[46px] font-extrabold tracking-tight text-white leading-none">
                <AnimatedStatValue value={stat.value} started={started} />
              </div>

              <div className="mt-2.5 text-sm sm:text-base font-medium text-white/90">
                {stat.label}
              </div>

              <span
                aria-hidden="true"
                className="mt-3.5 h-[3.5px] w-14 rounded-full bg-gradient-to-r from-[#ffb300] to-[#e91e63]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
