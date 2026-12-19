'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  FaChevronLeft,
  FaChevronRight,
  FaImages,
  FaPlay,
  FaTimes,
  FaVideo,
} from 'react-icons/fa';
import type { GalleryData } from '@/types/templates.types';

interface GalleryProps {
  data: GalleryData;
}

export function Gallery({ data }: GalleryProps) {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems =
    activeTab === 'photos'
      ? data.items
      : data.items.filter((item) => item.type === 'video');

  const activeLightboxItem =
    lightboxIdx !== null ? visibleItems[lightboxIdx] ?? null : null;

  useEffect(() => {
    if (lightboxIdx === null) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : prev === 0
              ? visibleItems.length - 1
              : prev - 1
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIdx, visibleItems.length]);

  return (
    <section
      id="gallery"
      className="w-full overflow-hidden dark-purple-surface py-8 lg:py-14 text-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2.5px] w-8 bg-[var(--color-accent)]" />
            <span className="text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-white/90">
              {data.eyebrow}
            </span>
            <span className="h-[2.5px] w-8 bg-[var(--color-accent)]" />
          </div>

          <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold leading-tight tracking-tight text-white">
            <span>{data.titleLight} </span>
            <span className="text-[var(--color-accent-pink)]">
              {data.titleAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-white/80">{data.subtitle}</p>

          {/* Filter Tabs */}
          <div className="pt-3 inline-flex items-center gap-2 rounded-full bg-white/10 p-1 border border-white/15">
            <button
              type="button"
              onClick={() => {
                setActiveTab('photos');
                setLightboxIdx(null);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'photos'
                  ? 'gradient-cta text-white shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <FaImages className="h-4 w-4" />
              <span>{data.photosTabLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('videos');
                setLightboxIdx(null);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'videos'
                  ? 'gradient-cta text-white shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <FaVideo className="h-4 w-4" />
              <span>{data.videosTabLabel}</span>
            </button>
          </div>
        </div>

        {/* 4x2 Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleItems.map((item, idx) => (
            <button
              key={`${item.title}-${idx}`}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-white/20 bg-[#1c062b] text-left shadow-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                unoptimized
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"
              />
              {item.type === 'video' && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 border-2 border-white/80 text-white shadow-lg group-hover:scale-110 transition-transform">
                    <FaPlay className="h-5 w-5 ml-0.5" />
                  </span>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxIdx(null)}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
          >
            <FaTimes className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous gallery item"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                lightboxIdx === 0 ? visibleItems.length - 1 : lightboxIdx - 1
              );
            }}
            className="absolute left-3 sm:left-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
          >
            <FaChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/20 bg-[#150321] shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              {activeLightboxItem.type === 'video' &&
              activeLightboxItem.videoUrl ? (
                <video
                  key={activeLightboxItem.videoUrl}
                  src={activeLightboxItem.videoUrl}
                  poster={activeLightboxItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.alt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              )}
            </div>
            <div className="flex items-center justify-between px-5 py-3 bg-[#1c062b] border-t border-white/10">
              <span className="text-sm font-bold text-white">
                {activeLightboxItem.title}
              </span>
              <span className="text-xs text-white/70">
                {lightboxIdx + 1} / {visibleItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next gallery item"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % visibleItems.length);
            }}
            className="absolute right-3 sm:right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
          >
            <FaChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}

