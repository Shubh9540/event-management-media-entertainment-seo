'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  FaArrowRight,
  FaCalendarAlt,
  FaCheckCircle,
  FaCommentAlt,
  FaEnvelope,
  FaFilm,
  FaPhoneAlt,
  FaRegCalendarAlt,
  FaUser,
  FaUsers,
} from 'react-icons/fa';
import { MdFestival } from 'react-icons/md';
import type { HeroData, HeroFeatureBadge } from '@/types/templates.types';

interface HeroProps {
  data: HeroData;
}

function renderFeatureIcon(icon: HeroFeatureBadge['icon']) {
  switch (icon) {
    case 'corporate':
      return <FaRegCalendarAlt className="h-8 w-8 text-white" />;
    case 'live':
      return <MdFestival className="h-9 w-9 text-white" />;
    case 'brand':
      return <FaUsers className="h-8 w-8 text-white" />;
    case 'media':
      return <FaFilm className="h-8 w-8 text-white" />;
  }
}

export function Hero({ data }: HeroProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventType, setEventType] = useState('');
  const [requirements, setRequirements] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setEmail('');
    setPhone('');
    setEventDate('');
    setEventType('');
    setRequirements('');
  };

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden hero-surface text-white"
    >
      {/* Full-bleed Concert & Stage Background */}
      <Image
        src={data.backgroundImage}
        alt={data.backgroundImageAlt}
        fill
        priority
        unoptimized
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#12031d]/92 via-[#240738]/78 to-[#12031d]/85"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Column: Eyebrow, Headline, Subtitle, 4 Feature Icons, Gradient CTA */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm sm:text-[15px] font-semibold tracking-[0.22em] uppercase text-white/90">
              {data.eyebrow}
            </p>

            <h1 className="font-extrabold tracking-tight leading-[1.08]">
              <span className="block text-[40px] sm:text-[52px] lg:text-[58px] text-white">
                {data.headlineTop}
              </span>
              <span className="block text-[40px] sm:text-[52px] lg:text-[58px] text-[var(--color-accent)]">
                {data.headlineAccent}
              </span>
              <span className="block text-[26px] sm:text-[32px] lg:text-[36px] text-white mt-1.5">
                {data.headlineBottom}
              </span>
            </h1>

            <p className="text-base sm:text-[18px] text-white/85 max-w-xl leading-relaxed">
              {data.subtitle}
            </p>

            {/* 4 Feature Badges with Vertical Gold Dividers */}
            <div className="grid grid-cols-2 sm:flex sm:flex-nowrap items-center gap-4 sm:gap-0 pt-2">
              {data.features.map((feat, idx) => (
                <div
                  key={`${feat.label}-${idx}`}
                  className="flex items-center"
                >
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:block h-12 w-[1.5px] mx-4 bg-gradient-to-b from-transparent via-[var(--color-accent)] to-transparent"
                    />
                  )}
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="flex h-10 items-center justify-center">
                      {renderFeatureIcon(feat.icon)}
                    </div>
                    <span className="text-[13px] sm:text-sm font-semibold text-white whitespace-nowrap">
                      {feat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={data.ctaHref}
                className="gradient-cta inline-flex items-center gap-2.5 rounded-full px-7 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.02]"
              >
                <span>{data.ctaLabel}</span>
                <FaArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: White Event Enquiry Form Card */}
          <div className="lg:col-span-5">
            <div
              id="contact"
              className="rounded-2xl bg-white p-5 sm:p-6 shadow-2xl text-[var(--color-heading)] max-w-md mx-auto lg:ml-auto"
            >
              <h2 className="text-xl sm:text-[22px] font-extrabold text-center text-[var(--color-heading)] mb-4">
                {data.form.title}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div className="relative">
                  <FaUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={data.form.namePlaceholder}
                    aria-label={data.form.namePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3.5 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <FaEnvelope className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={data.form.emailPlaceholder}
                    aria-label={data.form.emailPlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3.5 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <FaPhoneAlt className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={data.form.phonePlaceholder}
                    aria-label={data.form.phonePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3.5 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <FaCalendarAlt className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <input
                    type="text"
                    onFocus={(e) => {
                      e.currentTarget.type = 'date';
                    }}
                    onBlur={(e) => {
                      if (!e.currentTarget.value) {
                        e.currentTarget.type = 'text';
                      }
                    }}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder={data.form.datePlaceholder}
                    aria-label={data.form.datePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3.5 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <FaUsers className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    aria-label={data.form.eventTypePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3.5 py-2 text-sm text-[var(--color-heading)] focus:border-[var(--color-primary)] focus:outline-none"
                  >
                    <option value="">{data.form.eventTypePlaceholder}</option>
                    {data.form.eventTypeOptions.map((opt, idx) => (
                      <option key={`${opt}-${idx}`} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <FaCommentAlt className="pointer-events-none absolute left-3.5 top-3 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <textarea
                    rows={2}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder={data.form.requirementsPlaceholder}
                    aria-label={data.form.requirementsPlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3.5 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="gradient-cta w-full inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-6 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.01]"
                >
                  <span>{data.form.submitLabel}</span>
                  <FaArrowRight className="h-4 w-4" />
                </button>

                {status === 'success' && (
                  <p className="flex items-start gap-2 rounded-lg bg-emerald-50 border border-emerald-200 p-2.5 text-xs font-medium text-emerald-800">
                    <FaCheckCircle className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                    <span>{data.form.successMessage}</span>
                  </p>
                )}

                {status === 'error' && (
                  <p className="rounded-lg bg-rose-50 border border-rose-200 p-2.5 text-xs font-medium text-rose-700">
                    {data.form.errorMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
