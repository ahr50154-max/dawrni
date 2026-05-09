'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Cookie, X, ChevronDown } from 'lucide-react';

const STORAGE_KEY = 'dawrni-cookie-consent-v1';
const CONSENT_EVENT = 'dawrni:consent-changed';

export type ConsentCategories = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export type StoredConsent = {
  version: 1;
  timestamp: string;
  categories: ConsentCategories;
};

export function getStoredConsent(): StoredConsent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (parsed?.version !== 1) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearStoredConsent() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
}

export function CookieConsent() {
  const t = useTranslations('cookieConsent');
  const [open, setOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (!getStoredConsent()) setOpen(true);
    const onReopen = () => {
      setShowDetails(false);
      setOpen(true);
    };
    window.addEventListener('dawrni:open-cookie-settings', onReopen);
    return () => window.removeEventListener('dawrni:open-cookie-settings', onReopen);
  }, []);

  const persist = (categories: ConsentCategories) => {
    const payload: StoredConsent = {
      version: 1,
      timestamp: new Date().toISOString(),
      categories,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: payload }));
    setOpen(false);
  };

  const acceptAll = () =>
    persist({ necessary: true, analytics: true, marketing: true });
  const rejectAll = () =>
    persist({ necessary: true, analytics: false, marketing: false });
  const saveSelection = () =>
    persist({ necessary: true, analytics, marketing });

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 35%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="false"
        aria-labelledby="cookie-consent-title"
        aria-describedby="cookie-consent-desc"
        className="fixed z-50 left-1/2 -translate-x-1/2 bottom-3 sm:bottom-6 w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] max-w-[1100px] rounded-2xl shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--divider)',
          boxShadow:
            '0 10px 30px rgba(0,0,0,0.45), 0 0 0 1px rgba(245,130,32,0.08)',
        }}
      >
        <div className="p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--accent-orange-soft)',
                  border: '1px solid rgba(245,130,32,0.2)',
                }}
                aria-hidden="true"
              >
                <Cookie size={18} style={{ color: 'var(--accent-orange)' }} />
              </span>
              <div className="flex-1 min-w-0">
                <h2
                  id="cookie-consent-title"
                  className="text-[15px] sm:text-[16px] font-bold leading-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('title')}
                </h2>
                <p
                  id="cookie-consent-desc"
                  className="mt-1.5 text-[12.5px] sm:text-[13px] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t('description')}{' '}
                  <a
                    href="/privacy"
                    className="font-medium hover:underline"
                    style={{ color: 'var(--accent-orange)' }}
                  >
                    {t('privacyLink')}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setShowDetails((v) => !v)}
                  aria-expanded={showDetails}
                  className="mt-2 flex items-center gap-1.5 text-[11.5px] font-semibold transition-opacity hover:opacity-80"
                  style={{ color: 'var(--accent-orange)' }}
                >
                  {showDetails ? t('hideDetails') : t('customize')}
                  <ChevronDown
                    size={12}
                    style={{
                      transform: showDetails ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>
              </div>
              <button
                type="button"
                onClick={rejectAll}
                aria-label={t('close')}
                className="shrink-0 -mt-1 -mr-1 w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/5 lg:hidden"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X size={14} />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 lg:shrink-0 lg:w-auto">
              {showDetails ? (
                <button
                  type="button"
                  onClick={saveSelection}
                  className="px-5 py-2.5 text-[12.5px] font-semibold rounded-xl transition-opacity hover:opacity-90 whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--accent-orange)',
                    color: '#fff',
                  }}
                >
                  {t('savePreferences')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={acceptAll}
                  className="px-5 py-2.5 text-[12.5px] font-semibold rounded-xl transition-opacity hover:opacity-90 whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--accent-orange)',
                    color: '#fff',
                  }}
                >
                  {t('acceptAll')}
                </button>
              )}
              <button
                type="button"
                onClick={rejectAll}
                className="px-5 py-2.5 text-[12.5px] font-semibold rounded-xl transition-colors whitespace-nowrap"
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid var(--divider)',
                  color: 'var(--text-primary)',
                }}
              >
                {t('rejectAll')}
              </button>
            </div>
          </div>

          {showDetails && (
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-5 rounded-xl p-3"
              style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--divider)',
              }}
            >
              <CategoryRow
                label={t('necessaryTitle')}
                description={t('necessaryDesc')}
                checked
                disabled
              />
              <CategoryRow
                label={t('analyticsTitle')}
                description={t('analyticsDesc')}
                checked={analytics}
                onChange={setAnalytics}
              />
              <CategoryRow
                label={t('marketingTitle')}
                description={t('marketingDesc')}
                checked={marketing}
                onChange={setMarketing}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function CategoryRow({
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label
      className="flex items-start gap-3 p-2 rounded-lg cursor-pointer"
      style={{ opacity: disabled ? 0.75 : 1, cursor: disabled ? 'default' : 'pointer' }}
    >
      <span className="relative inline-flex shrink-0 mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="w-10 h-[22px] rounded-full transition-colors"
          style={{
            backgroundColor: checked
              ? 'var(--accent-orange)'
              : 'rgba(120,120,130,0.45)',
            border: checked
              ? '1px solid var(--accent-orange)'
              : '1px solid rgba(255,255,255,0.18)',
            boxShadow: checked
              ? 'inset 0 0 0 1px rgba(255,255,255,0.08)'
              : 'inset 0 1px 2px rgba(0,0,0,0.35)',
          }}
        />
        <span
          aria-hidden="true"
          className="absolute top-[3px] w-4 h-4 rounded-full bg-white transition-all"
          style={{
            left: checked ? '21px' : '3px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.45)',
          }}
        />
      </span>
      <span className="flex-1 min-w-0">
        <span
          className="block text-[12px] font-semibold"
          style={{ color: 'var(--text-primary)' }}
        >
          {label}
        </span>
        <span
          className="block text-[11px] leading-snug mt-0.5"
          style={{ color: 'var(--text-secondary)' }}
        >
          {description}
        </span>
      </span>
    </label>
  );
}

export function openCookieSettings() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('dawrni:open-cookie-settings'));
}
