'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { PublicStats } from '@/types';

interface StatsBarProps {
  stats: PublicStats | null;
}

function useCountUp(target: number, enabled: boolean): number {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled || target === 0) {
      setValue(target);
      return;
    }
    const duration = 1500;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      setValue(Math.round(progress * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, enabled]);

  return value;
}

interface StatItemProps {
  target: number;
  label: string;
  suffix?: string;
  decimals?: number;
  animated: boolean;
}

function StatItem({ target, label, suffix = '', decimals = 0, animated }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const counted = useCountUp(target, visible && animated);
  const displayed = animated ? counted : target;
  const formatted = decimals > 0 ? displayed.toFixed(decimals) : displayed.toLocaleString();

  return (
    <div ref={ref} className="flex flex-col items-center gap-1 px-6 py-6 flex-1 min-w-[120px]">
      <span className="text-3xl lg:text-4xl font-extrabold tabular-nums" style={{ color: 'var(--accent-orange)' }}>
        {formatted}{suffix}
      </span>
      <span className="text-xs text-center max-w-[100px]" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </span>
    </div>
  );
}

export function StatsBar({ stats }: StatsBarProps) {
  const t = useTranslations('landing.stats');
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setPrefersReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const animated = !prefersReduced;
  const s = stats ?? { users_count: 0, companies_count: 0, categories_count: 0, avg_rating: 0 };

  return (
    <section
      className="py-8 px-4 border-y"
      style={{ borderColor: 'var(--divider)', backgroundColor: 'var(--bg-surface)' }}
      aria-label="Platform statistics"
    >
      <div className="max-w-5xl mx-auto flex flex-wrap justify-center divide-x" style={{ borderColor: 'var(--divider)' }}>
        <StatItem target={s.users_count} label={t('users')} animated={animated} />
        <StatItem target={s.companies_count} label={t('companies')} animated={animated} />
        <StatItem target={s.categories_count} label={t('categories')} animated={animated} />
        <StatItem target={s.avg_rating} label={t('rating')} suffix="★" decimals={1} animated={animated} />
      </div>
    </section>
  );
}
