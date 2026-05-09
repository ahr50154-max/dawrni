'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useReducedMotion, motion } from 'framer-motion';
import { ServiceCard } from '@/components/common/ServiceCard';
import { EmptyState } from '@/components/common/EmptyState';
import type { FeaturedService } from '@/types';

interface FeaturedServicesSectionProps {
  services: FeaturedService[];
}

export function FeaturedServicesSection({ services }: FeaturedServicesSectionProps) {
  const t = useTranslations('landing.featured');
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-20 px-4" aria-labelledby="featured-services-heading">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h2
            id="featured-services-heading"
            className="text-2xl lg:text-3xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('heading')}
          </h2>
          <Link
            href="/services"
            className="text-sm font-medium transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: 'var(--accent-orange)', outlineColor: 'var(--accent-orange)' }}
          >
            {t('viewAll')}
          </Link>
        </div>

        {services.length === 0 ? (
          <EmptyState body={t('empty')} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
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
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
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
