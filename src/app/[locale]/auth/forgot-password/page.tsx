'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Loader2, MailCheck } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/browser';
import {
  AuthPageShell,
  authBlurStyle,
  authButtonStyle,
  authFocusStyle,
  authInputStyle,
} from '@/components/auth/AuthPageShell';

export default function ForgotPasswordPage() {
  const t = useTranslations('auth');
  const tLanding = useTranslations('landing');
  const supabase = createSupabaseBrowserClient();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email) { setError(t('errors.required')); return; }
    setLoading(true);
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?type=recovery`,
      });
      if (resetError) throw resetError;
      setSent(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to send reset link');
    } finally {
      setLoading(false);
    }
  };

  const benefits = [
    { title: tLanding('howItWorks.step1Title'), desc: tLanding('howItWorks.step1Desc') },
    { title: tLanding('howItWorks.step2Title'), desc: tLanding('howItWorks.step2Desc') },
    { title: tLanding('howItWorks.step3Title'), desc: tLanding('howItWorks.step3Desc') },
  ];

  return (
    <AuthPageShell
      eyebrow={tLanding('hero.subline').split('—')[0].trim()}
      title={sent ? t('checkEmailTitle') : t('forgotTitle')}
      subtitle={sent ? t('checkEmailBody') : tLanding('companyCta.benefit2')}
      benefits={benefits}
    >
      <div className="auth-content-stack flex flex-col gap-8 py-4">
        {sent ? (
          <div className="flex flex-col items-center gap-6 py-8">
            <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--aph-success-bg)' }}>
              <MailCheck size={40} style={{ color: '#f58220' }} />
            </div>
            <Link
              href="/auth/login"
              className="text-sm font-semibold hover:underline"
              style={{ color: 'var(--aph-text-link)' }}
            >
              {t('signInHere')}
            </Link>
          </div>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="auth-form flex flex-col gap-6">
              <div className="auth-field flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: 'var(--aph-text-label)' }}>
                  {t('emailLabel')}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('emailPlaceholder')}
                  style={authInputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = authFocusStyle.borderColor;
                    e.target.style.boxShadow = authFocusStyle.boxShadow;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = authBlurStyle.borderColor;
                    e.target.style.boxShadow = authBlurStyle.boxShadow;
                  }}
                  autoComplete="email"
                />
              </div>

              {error && <p className="rounded-lg px-3 py-2 text-center text-sm" style={{ color: 'var(--aph-error-text)', backgroundColor: 'var(--aph-error-bg)' }}>{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 font-bold text-white rounded-full transition-opacity hover:opacity-90 disabled:opacity-60"
                style={authButtonStyle}
              >
                {loading && <Loader2 size={18} className="animate-spin" />}
                {t('sendResetButton')}
              </button>
            </form>

            <p className="auth-footer-text text-sm text-center" style={{ color: 'var(--aph-text-sub)' }}>
              {t('hasAccount')}{' '}
              <Link href="/auth/login" className="font-semibold hover:underline" style={{ color: 'var(--aph-text-link)' }}>
                {t('signInHere')}
              </Link>
            </p>
          </>
        )}
      </div>
    </AuthPageShell>
  );
}
