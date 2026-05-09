import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function CompanyCTASection() {
  const t = useTranslations('landing.companyCta');

  const benefits = [t('benefit1'), t('benefit2'), t('benefit3')];

  return (
    <section className="py-20 px-4" aria-labelledby="company-cta-heading">
      <div className="max-w-5xl mx-auto">
        <div
          className="rounded-2xl overflow-hidden flex flex-col lg:flex-row"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          {/* Left — benefit list */}
          <div className="flex-1 p-10 lg:p-14 flex flex-col justify-center gap-6">
            <h2
              id="company-cta-heading"
              className="text-2xl lg:text-3xl font-bold leading-snug"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('heading')}
            </h2>
            <ul className="flex flex-col gap-4">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0"
                    style={{ color: 'var(--accent-orange)' }}
                  />
                  <span className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — orange gradient CTA panel */}
          <div
            className="lg:w-72 p-10 lg:p-14 flex flex-col items-center justify-center gap-6"
            style={{
              background: 'linear-gradient(135deg, var(--accent-orange) 0%, #d96a10 100%)',
            }}
          >
            <p className="text-white text-center text-lg font-semibold leading-snug">
              {t('heading')}
            </p>
            <Link
              href="/company/auth/register"
              className="block w-full text-center px-6 py-3 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{ backgroundColor: 'white', color: 'var(--accent-orange)' }}
            >
              {t('cta')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
