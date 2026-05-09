'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import {
  Mail,
  Phone,
  MessageCircle,
  Loader2,
  CheckCircle,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';

const STROKE = 'color-mix(in srgb, var(--text-secondary) 28%, transparent)';
const STROKE_STRONG = 'color-mix(in srgb, var(--text-primary) 55%, transparent)';

export default function ContactPage() {
  const t = useTranslations('staticPages');
  const locale = useLocale();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('general');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const inquiryOptions = [
    { value: 'general', label: t('contactInquiryGeneral') },
    { value: 'client', label: t('contactInquiryClient') },
    { value: 'company', label: t('contactInquiryCompany') },
    { value: 'report', label: t('contactInquiryReport') },
    { value: 'press', label: t('contactInquiryPress') },
    { value: 'other', label: t('contactInquiryOther') },
  ];

  const isValid = name.trim() && email.trim() && message.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setError('');
    try {
      const inquiryLabel =
        inquiryOptions.find((o) => o.value === inquiryType)?.label ?? inquiryType;
      const subject = `${t('contactFormTitle')} — ${inquiryLabel}`;

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          message,
          name,
          email,
          phone,
          inquiryType,
        }),
      });
      if (!res.ok) throw new Error('request failed');
      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setInquiryType('general');
      setMessage('');
    } catch {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fieldBase: React.CSSProperties = {
    backgroundColor: 'var(--bg-primary)',
    color: 'var(--text-primary)',
    border: `1.5px solid ${STROKE}`,
    borderRadius: 10,
    padding: '0 16px',
    fontSize: 15,
    outline: 'none',
    width: '100%',
    height: 50,
    transition: 'border-color 160ms ease, background-color 160ms ease',
  };

  const labelStyle: React.CSSProperties = {
    color: 'var(--text-secondary)',
    fontSize: 13,
    fontWeight: 500,
  };

  const focusOn = (e: React.FocusEvent<HTMLElement>) => {
    e.currentTarget.style.borderColor = 'var(--text-primary)';
  };
  const focusOff = (e: React.FocusEvent<HTMLElement>) => {
    e.currentTarget.style.borderColor = STROKE;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Header */}
      <section className="pt-12 pb-10 lg:pt-16 lg:pb-12 2xl:pt-20 2xl:pb-14 px-4 sm:px-6 lg:px-10">
        <div className="max-w-5xl xl:max-w-6xl 2xl:max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] items-center gap-10 lg:gap-12">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-5 lg:gap-6 2xl:gap-7">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] lg:text-xs font-medium uppercase tracking-[0.22em]"
              style={{
                color: 'var(--text-secondary)',
                border: `1px solid ${STROKE}`,
                backgroundColor:
                  'color-mix(in srgb, var(--bg-surface) 60%, transparent)',
              }}
            >
              <span
                className="relative inline-flex w-1.5 h-1.5"
                aria-hidden="true"
              >
                <span
                  className="absolute inset-0 rounded-full animate-ping"
                  style={{ backgroundColor: 'var(--accent-orange)', opacity: 0.7 }}
                />
                <span
                  className="relative inline-block w-1.5 h-1.5 rounded-full kicker-dot-blink"
                  style={{ backgroundColor: 'var(--accent-orange)' }}
                />
              </span>
              {t('contactKicker')}
            </span>
            <h1
              className="text-3xl md:text-4xl lg:text-5xl 2xl:text-6xl font-semibold tracking-tight max-w-2xl 2xl:max-w-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('contactHeadline')} {t('contactHeadlineAccent')}
            </h1>
            <p
              className="text-sm md:text-base 2xl:text-lg max-w-lg 2xl:max-w-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('contactSubtitle')}
            </p>
          </div>

          {/* Hero illustration */}
          <div className="hidden lg:flex justify-center lg:justify-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/illustrations/contact-hero.svg"
              alt=""
              aria-hidden="true"
              className="w-[200px] xl:w-[230px] 2xl:w-[260px] h-auto select-none pointer-events-none"
              style={{
                filter:
                  'drop-shadow(0 24px 48px rgba(245, 130, 32, 0.16))',
              }}
            />
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="pb-14 lg:pb-20 2xl:pb-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-5xl xl:max-w-6xl 2xl:max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 2xl:gap-24">
          {/* Form */}
          <div
            className="rounded-2xl p-6 md:p-8 lg:p-10 2xl:p-12"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: `1.5px solid ${STROKE_STRONG}`,
            }}
          >
            {success ? (
              <div className="flex flex-col items-center gap-6 text-center py-10 md:py-12">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/illustrations/contact-message-sent.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[220px] md:w-[260px] 2xl:w-[300px] h-auto select-none pointer-events-none"
                  style={{
                    filter:
                      'drop-shadow(0 18px 40px rgba(245, 130, 32, 0.18))',
                  }}
                />
                <div className="flex flex-col items-center gap-3">
                  <CheckCircle
                    size={20}
                    style={{ color: 'var(--success)' }}
                  />
                  <p
                    className="text-base 2xl:text-lg font-medium max-w-sm"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {t('contactSuccess')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="text-sm font-medium underline-offset-4 hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t('contactSend')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5 2xl:gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label style={labelStyle}>{t('contactName')}</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('contactNamePlaceholder')}
                      style={fieldBase}
                      onFocus={focusOn}
                      onBlur={focusOff}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label style={labelStyle}>{t('contactEmailLabel')}</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('contactEmailPlaceholder')}
                      style={fieldBase}
                      onFocus={focusOn}
                      onBlur={focusOff}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label style={labelStyle}>{t('contactPhoneLabel')}</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t('contactPhonePlaceholder')}
                      style={fieldBase}
                      onFocus={focusOn}
                      onBlur={focusOff}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label style={labelStyle}>{t('contactInquiryType')}</label>
                    <div className="relative">
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        style={{
                          ...fieldBase,
                          appearance: 'none',
                          WebkitAppearance: 'none',
                          MozAppearance: 'none',
                          paddingRight: 40,
                          cursor: 'pointer',
                        }}
                        onFocus={focusOn}
                        onBlur={focusOff}
                      >
                        {inquiryOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-3"
                        style={{ color: 'var(--text-secondary)' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label style={labelStyle}>{t('contactMessage')}</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('contactMessagePlaceholder')}
                    rows={6}
                    style={{
                      ...fieldBase,
                      height: 'auto',
                      padding: '14px 16px',
                      resize: 'vertical',
                      minHeight: 160,
                      lineHeight: 1.6,
                    }}
                    onFocus={focusOn}
                    onBlur={focusOff}
                  />
                </div>

                {error && (
                  <p className="text-sm" style={{ color: 'var(--error)' }}>
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || !isValid}
                  className="group/btn flex items-center justify-center gap-2 text-sm 2xl:text-base font-semibold rounded-[10px] transition-all hover:opacity-95 hover:shadow-lg disabled:opacity-50 disabled:hover:shadow-none mt-1"
                  style={{
                    height: 52,
                    backgroundColor: 'var(--accent-orange)',
                    color: '#FFFFFF',
                    boxShadow:
                      '0 1px 0 0 color-mix(in srgb, #FFFFFF 14%, transparent) inset',
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>{t('contactSending')}</span>
                    </>
                  ) : (
                    <>
                      <span>{t('contactSend')}</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover/btn:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Info column */}
          <aside className="flex flex-col justify-between gap-6 lg:h-full">
            <div
              className="flex flex-col"
              style={{ borderTop: `1px solid ${STROKE}` }}
            >
              <ContactRow
                icon={<Mail size={16} />}
                label={t('contactEmailLabel')}
                value={t('contactEmailValue')}
                href={`mailto:${t('contactEmailValue')}`}
              />
              <ContactRow
                icon={<Phone size={16} />}
                label={t('contactPhoneLabel')}
                value={t('contactPhoneValue')}
                href={`tel:${t('contactPhoneValue').replace(/\s/g, '')}`}
              />
              <div
                className="flex items-center justify-between py-6 2xl:py-7"
                style={{ borderTop: `1px solid ${STROKE}` }}
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] uppercase tracking-[0.18em]" style={{ color: 'var(--text-secondary)' }}>
                    {t('contactResponseLabel')}
                  </span>
                  <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                    {t('contactResponseValue')}
                  </span>
                </div>
                <span
                  className="relative inline-flex w-2 h-2"
                  aria-hidden="true"
                >
                  <span
                    className="absolute inset-0 rounded-full animate-ping"
                    style={{ backgroundColor: 'var(--success)', opacity: 0.55 }}
                  />
                  <span
                    className="relative inline-block w-2 h-2 rounded-full"
                    style={{ backgroundColor: 'var(--success)' }}
                  />
                </span>
              </div>
              <div
                className="flex items-center justify-between py-6 2xl:py-7"
                style={{
                  borderTop: `1px solid ${STROKE}`,
                  borderBottom: `1px solid ${STROKE}`,
                }}
              >
                <span className="text-[11px] uppercase tracking-[0.18em]" style={{ color: 'var(--text-secondary)' }}>
                  {t('contactFollow')}
                </span>
                <div className="flex items-center gap-2">
                  <SocialIconLink href="https://wa.me/" ariaLabel="WhatsApp">
                    <MessageCircle size={15} />
                  </SocialIconLink>
                  <SocialIconLink href="https://www.tiktok.com/" ariaLabel="TikTok">
                    <TikTokGlyph />
                  </SocialIconLink>
                  <SocialIconLink href="https://www.instagram.com/" ariaLabel="Instagram">
                    <InstagramGlyph />
                  </SocialIconLink>
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <QuickLink
                href={`/${locale}/services`}
                text={t('contactSupportClientHint')}
              />
              <QuickLink
                href={`/${locale}/company/auth/register`}
                text={t('contactSupportCompanyHint')}
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function QuickLink({ href, text }: { href: string; text: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-3 py-5 2xl:py-6 text-sm 2xl:text-[15px] transition-colors"
      style={{
        color: 'var(--text-secondary)',
        borderBottom: `1px solid ${STROKE}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = 'var(--text-primary)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = 'var(--text-secondary)';
      }}
    >
      <span className="flex-1">{text}</span>
      <ArrowUpRight
        size={14}
        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group flex items-center gap-4 py-6 2xl:py-7 transition-colors"
      style={{ borderBottom: `1px solid ${STROKE}` }}
    >
      <span
        className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0 transition-colors"
        style={{
          color: 'var(--text-secondary)',
          border: `1px solid ${STROKE}`,
          backgroundColor:
            'color-mix(in srgb, var(--bg-surface) 40%, transparent)',
        }}
      >
        {icon}
      </span>
      <div className="flex flex-col flex-1 min-w-0">
        <span className="text-[11px] uppercase tracking-[0.18em]" style={{ color: 'var(--text-secondary)' }}>
          {label}
        </span>
        <span
          className="text-sm 2xl:text-[15px] truncate transition-colors"
          style={{ color: 'var(--text-primary)' }}
        >
          {value}
        </span>
      </div>
      <ArrowUpRight
        size={14}
        className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        style={{ color: 'var(--text-secondary)' }}
      />
    </a>
  );
}

function SocialIconLink({
  href,
  ariaLabel,
  children,
}: {
  href: string;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={ariaLabel}
      className="flex items-center justify-center w-9 h-9 rounded-full transition-colors"
      style={{
        color: 'var(--text-secondary)',
        border: `1px solid ${STROKE}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = 'var(--text-primary)';
        e.currentTarget.style.borderColor = STROKE_STRONG;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = 'var(--text-secondary)';
        e.currentTarget.style.borderColor = STROKE;
      }}
    >
      {children}
    </a>
  );
}

function InstagramGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TikTokGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}
