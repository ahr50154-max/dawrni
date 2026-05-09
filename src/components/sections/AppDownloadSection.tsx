import { useTranslations } from 'next-intl';

export function AppDownloadSection() {
  const t = useTranslations('landing.appDownload');

  return (
    <section className="py-20 px-4" aria-labelledby="app-download-heading">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        {/* Phone mockup placeholder */}
        <div className="shrink-0 hidden lg:flex">
          <div
            className="w-44 h-80 rounded-[2.5rem] border-4 flex items-center justify-center shadow-xl"
            style={{
              borderColor: 'var(--divider)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <span className="text-4xl" aria-hidden="true">
              📱
            </span>
          </div>
        </div>

        {/* Copy + badges */}
        <div className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left">
          <h2
            id="app-download-heading"
            className="text-2xl lg:text-3xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('heading')}
          </h2>
          <p className="text-sm max-w-sm" style={{ color: 'var(--text-secondary)' }}>
            {t('subline')}
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            {/* App Store badge */}
            <a
              href="#"
              aria-label={t('appStoreAlt')}
              className="flex items-center gap-3 px-5 py-3 rounded-xl border transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: 'var(--divider)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                outlineColor: 'var(--accent-orange)',
              }}
            >
              <span className="text-2xl" aria-hidden="true">
                🍎
              </span>
              <div className="text-left">
                <p className="text-[10px] leading-none" style={{ color: 'var(--text-secondary)' }}>
                  Download on the
                </p>
                <p className="text-sm font-semibold">App Store</p>
              </div>
            </a>

            {/* Google Play badge */}
            <a
              href="#"
              aria-label={t('googlePlayAlt')}
              className="flex items-center gap-3 px-5 py-3 rounded-xl border transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: 'var(--divider)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                outlineColor: 'var(--accent-orange)',
              }}
            >
              <span className="text-2xl" aria-hidden="true">
                ▶️
              </span>
              <div className="text-left">
                <p className="text-[10px] leading-none" style={{ color: 'var(--text-secondary)' }}>
                  Get it on
                </p>
                <p className="text-sm font-semibold">Google Play</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
