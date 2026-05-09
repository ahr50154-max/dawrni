'use client';

import { useState, useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { StarRating } from '@/components/common/StarRating';
import type { Testimonial } from '@/types';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const t = useTranslations('landing.testimonials');
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (testimonials.length <= 1) return;

    intervalRef.current = setInterval(() => {
      if (!paused) {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
      }
    }, 3000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, testimonials.length]);

  if (testimonials.length === 0) return null;

  const active = testimonials[activeIndex];
  const truncated =
    active.comment.length > 200 ? `${active.comment.slice(0, 200)}…` : active.comment;

  return (
    <section className="py-20 px-4" aria-labelledby="testimonials-heading">
      <div className="max-w-3xl mx-auto">
        <h2
          id="testimonials-heading"
          className="text-2xl lg:text-3xl font-bold text-center mb-12"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('heading')}
        </h2>

        {/* Carousel */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-live="polite"
          aria-atomic="true"
          role="region"
          aria-label={t('heading')}
        >
          <div
            className="rounded-2xl p-8 flex flex-col gap-4"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <StarRating value={active.rating} size="sm" />
            <blockquote>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                &ldquo;{truncated}&rdquo;
              </p>
            </blockquote>
            <footer className="flex flex-col gap-0.5 mt-2">
              <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                {active.reviewer_name}
              </span>
              {(active.service_title ?? active.company_name) && (
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {active.service_title ?? active.company_name}
                </span>
              )}
            </footer>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setActiveIndex(i)}
                className="w-2 h-2 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: i === activeIndex ? 'var(--accent-orange)' : 'var(--divider)',
                  outlineColor: 'var(--accent-orange)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
