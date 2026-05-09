'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useReducedMotion, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { SearchBar } from '@/components/common/SearchBar';
import { ServiceCard } from '@/components/common/ServiceCard';
import type { FeaturedService } from '@/types';

interface HeroSectionProps {
  featuredServices: FeaturedService[];
}

const STAGGER_OFFSETS = [0, 0.5, 1.0];

export function HeroSection({ featuredServices }: HeroSectionProps) {
  const t = useTranslations('landing.hero');
  const prefersReduced = useReducedMotion();

  const cards = featuredServices.slice(0, 3);

  return (
    <section
      className="relative overflow-hidden py-20 px-4"
      aria-labelledby="hero-heading"
    >
      {/* Radial glow background */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: 'var(--accent-orange)' }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
        {/* Left — copy + search */}
        <div className="flex-1 flex flex-col gap-6 items-start">
          {/* Country chip */}
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium"
            style={{
              backgroundColor: 'var(--accent-orange-soft)',
              color: 'var(--accent-orange)',
            }}
          >
            <MapPin size={13} aria-hidden="true" />
            {t('countryChip')}
          </div>

          {/* Headline */}
          <h1
            id="hero-heading"
            className="text-4xl lg:text-5xl font-extrabold leading-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('headline')}
          </h1>

          {/* Subline */}
          <p className="text-base lg:text-lg max-w-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {t('subline')}
          </p>

          {/* Search bar */}
          <div className="w-full max-w-xl">
            <SearchBar />
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3 mt-2">
            <Link
              href="/services"
              className="px-6 py-3 rounded-xl font-semibold text-sm text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ backgroundColor: 'var(--accent-orange)', outlineColor: 'var(--accent-orange)' }}
            >
              {t('ctaExplore')}
            </Link>
            <Link
              href="/company/auth/register"
              className="px-6 py-3 rounded-xl font-semibold text-sm border transition-colors hover:border-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: 'var(--divider)',
                color: 'var(--text-primary)',
                outlineColor: 'var(--accent-orange)',
              }}
            >
              {t('ctaList')}
            </Link>
          </div>
        </div>

        {/* Right — floating service cards (desktop only) */}
        {cards.length > 0 && (
          <div className="hidden lg:flex flex-col gap-4 w-72 shrink-0" aria-hidden="true">
            {cards.map((service, i) => (
              prefersReduced ? (
                <div key={service.id}>
                  <ServiceCard
                    service={service}
                    isFavorited={false}
                    onFavoriteToggle={() => {}}
                  />
                </div>
              ) : (
                <motion.div
                  key={service.id}
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 4,
                    delay: STAGGER_OFFSETS[i],
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <ServiceCard
                    service={service}
                    isFavorited={false}
                    onFavoriteToggle={() => {}}
                  />
                </motion.div>
              )
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
