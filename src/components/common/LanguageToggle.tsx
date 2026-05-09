'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export function LanguageToggle({ currentLocale }: { currentLocale: string }) {
  const t = useTranslations('languageToggle');
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (locale: string) => {
    // Replace the locale prefix in the pathname
    const segments = pathname.split('/');
    if (segments[1] === 'de' || segments[1] === 'en') {
      segments[1] = locale;
    } else {
      segments.splice(1, 0, locale);
    }
    const newPath = segments.join('/') || '/';
    document.cookie = `NEXT_LOCALE=${locale};path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`;
    router.push(newPath);
  };

  return (
    <div
      className="flex items-center rounded-full p-0.5 gap-0.5"
      style={{ backgroundColor: 'var(--bg-surface-alt)' }}
      aria-label={t('label')}
      role="group"
    >
      {(['de', 'en'] as const).map((locale) => (
        <button
          key={locale}
          onClick={() => switchLocale(locale)}
          aria-label={locale === 'de' ? t('ariaLabel') : t('ariaLabel')}
          aria-pressed={currentLocale === locale}
          className={cn(
            'px-2.5 py-1 rounded-full text-xs font-medium transition-colors',
            currentLocale === locale
              ? 'text-white'
              : 'text-text-secondary hover:text-text-primary',
          )}
          style={
            currentLocale === locale
              ? { backgroundColor: 'var(--accent-orange)' }
              : undefined
          }
        >
          {locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
