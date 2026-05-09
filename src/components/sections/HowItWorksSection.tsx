import { Search, CalendarCheck, Star } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function HowItWorksSection() {
  const t = useTranslations('landing.howItWorks');

  const steps = [
    { icon: Search, titleKey: 'step1Title' as const, descKey: 'step1Desc' as const, step: 1 },
    { icon: CalendarCheck, titleKey: 'step2Title' as const, descKey: 'step2Desc' as const, step: 2 },
    { icon: Star, titleKey: 'step3Title' as const, descKey: 'step3Desc' as const, step: 3 },
  ];

  return (
    <section className="py-20 px-4" aria-labelledby="how-it-works-heading">
      <div className="max-w-5xl mx-auto">
        <h2
          id="how-it-works-heading"
          className="text-3xl font-bold text-center mb-14"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('heading')}
        </h2>

        <div className="relative flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-0">
          {/* Dashed connecting line (desktop only) */}
          <div
            className="hidden lg:block absolute top-10 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-px border-t-2 border-dashed"
            style={{ borderColor: 'var(--accent-orange)', opacity: 0.4 }}
            aria-hidden="true"
          />

          {steps.map(({ icon: Icon, titleKey, descKey, step }) => (
            <div key={step} className="flex flex-col items-center text-center flex-1 relative z-10 px-4">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5 shadow-md"
                style={{ backgroundColor: 'var(--accent-orange-soft)' }}
              >
                <Icon size={32} style={{ color: 'var(--accent-orange)' }} />
              </div>
              <span
                className="text-xs font-semibold mb-1 tracking-widest uppercase"
                style={{ color: 'var(--accent-orange)' }}
              >
                {step < 10 ? `0${step}` : step}
              </span>
              <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>
                {t(titleKey)}
              </h3>
              <p className="text-sm leading-relaxed max-w-[180px]" style={{ color: 'var(--text-secondary)' }}>
                {t(descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
