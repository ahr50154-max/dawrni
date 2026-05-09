'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('errors');
  const tCommon = useTranslations('common');

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6 px-4"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <p className="text-6xl font-bold" style={{ color: 'var(--error)' }}>500</p>
      <h1 className="text-2xl font-semibold">{t('serverError')}</h1>
      <p className="text-center max-w-sm" style={{ color: 'var(--text-secondary)' }}>
        {t('serverErrorDescription')}
      </p>
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="px-6 py-3 rounded-xl font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--accent-orange)' }}
        >
          {tCommon('retry')}
        </button>
        <Link
          href="/"
          className="px-6 py-3 rounded-xl font-medium transition-opacity hover:opacity-80"
          style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
        >
          {tCommon('goHome')}
        </Link>
      </div>
    </div>
  );
}
