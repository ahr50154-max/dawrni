'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '@/providers/AuthProvider';
import { createSupabaseBrowserClient } from '@/lib/supabase/browser';
import {
  AuthPageShell,
  authBlurStyle,
  authButtonStyle,
  authFocusStyle,
  authInputStyle,
} from '@/components/auth/AuthPageShell';

export default function LoginPage() {
  const t = useTranslations('auth');
  const tLanding = useTranslations('landing');
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') ?? '/dashboard';
  const { signIn, signInWithOAuth, signOut, user, accountType } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // If a company-account user lands here while signed in, kick them to
    // their dashboard rather than silently letting them access the client area.
    if (user && accountType === 'company') {
      router.replace('/company/dashboard');
      return;
    }
    if (user && accountType === 'client') router.replace(redirect);
  }, [user, accountType, redirect, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const fe: Record<string, boolean> = {};
    if (!email) fe.email = true;
    if (!password) fe.password = true;
    if (Object.keys(fe).length > 0) { setFieldErrors(fe); return; }
    setFieldErrors({});
    setLoading(true);
    try {
      await signIn(email, password);
      // After signIn the AuthProvider re-resolves the account type. Read the
      // freshly authenticated user and fetch their company membership directly
      // to avoid a race with React state.
      const supabase = createSupabaseBrowserClient();
      const { data: { user: authedUser } } = await supabase.auth.getUser();
      if (authedUser) {
        const { data: membership } = await supabase
          .from('company_agents')
          .select('company_id')
          .eq('user_id', authedUser.id)
          .eq('is_active', true)
          .limit(1)
          .maybeSingle();
        if (membership) {
          await signOut();
          setError(t('errors.companyAccountOnClientLogin'));
          return;
        }
      }
      router.replace(redirect);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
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
      title={t('loginTitle')}
      subtitle={tLanding('companyCta.benefit2')}
      benefits={benefits}
    >
      <div className="auth-content-stack flex flex-col">

          {/* Role toggle */}
          <div
            className="flex rounded-xl p-[3px]"
            style={{ backgroundColor: 'var(--aph-bg-toggle)' }}
          >
            <span
              className="flex-1 py-2 text-[13.5px] font-semibold text-center rounded-[9px] shadow-sm"
              style={{ backgroundColor: '#f58220', color: 'white' }}
            >
              {t('clientTab')}
            </span>
            <Link
              href="/company/auth/login"
              className="flex-1 py-2 text-[13.5px] font-medium text-center rounded-[9px] transition-colors"
              style={{ color: 'var(--aph-text-muted)' }}
            >
              {t('companyTab')}
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="auth-form flex flex-col">
            {/* Email */}
            <div className="auth-field flex flex-col">
              <label className="auth-label">
                {t('emailLabel')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (fieldErrors.email) setFieldErrors(p => ({ ...p, email: false })); }}
                placeholder={t('emailPlaceholder')}
                autoComplete="email"
                style={{ ...authInputStyle, ...(fieldErrors.email ? { borderColor: '#ef4444' } : {}) }}
                onFocus={(e) => {
                  e.target.style.borderColor = fieldErrors.email ? '#ef4444' : authFocusStyle.borderColor;
                  e.target.style.boxShadow = authFocusStyle.boxShadow;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = fieldErrors.email ? '#ef4444' : authBlurStyle.borderColor;
                  e.target.style.boxShadow = authBlurStyle.boxShadow;
                }}
              />
            </div>

            {/* Password */}
            <div className="auth-field flex flex-col">
              <label className="auth-label">
                {t('passwordLabel')}
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); if (fieldErrors.password) setFieldErrors(p => ({ ...p, password: false })); }}
                  placeholder={t('passwordPlaceholder')}
                  autoComplete="current-password"
                  style={{ ...authInputStyle, paddingRight: 52, ...(fieldErrors.password ? { borderColor: '#ef4444' } : {}) }}
                  onFocus={(e) => {
                    e.target.style.borderColor = fieldErrors.password ? '#ef4444' : authFocusStyle.borderColor;
                    e.target.style.boxShadow = authFocusStyle.boxShadow;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = fieldErrors.password ? '#ef4444' : authBlurStyle.borderColor;
                    e.target.style.boxShadow = authBlurStyle.boxShadow;
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                  style={{ color: 'var(--aph-text-muted)' }}
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Forgot password */}
            <div className="flex justify-end -mt-1">
              <Link
                href="/auth/forgot-password"
                className="text-[12.5px] font-medium hover:underline"
                style={{ color: 'var(--aph-text-link)' }}
              >
                {t('forgotPasswordLink')}
              </Link>
            </div>

            {error && (
              <p className="text-[13px] text-center py-2 px-3 rounded-lg" style={{ color: 'var(--aph-error-text)', backgroundColor: 'var(--aph-error-bg)' }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 font-bold text-white rounded-xl transition-all hover:opacity-95 hover:-translate-y-px disabled:opacity-60 disabled:translate-y-0"
              style={authButtonStyle}
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {t('signInButton')}
            </button>
          </form>

          {/* Divider + Google */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px" style={{ backgroundColor: 'var(--aph-divider)' }} />
              <span className="text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--aph-text-muted)' }}>{t('orContinueWith')}</span>
              <div className="flex-1 h-px" style={{ backgroundColor: 'var(--aph-divider)' }} />
            </div>
            <button
              type="button"
              onClick={() => signInWithOAuth('google')}
              className="flex items-center justify-center gap-2.5 rounded-xl text-[13.5px] font-semibold transition-colors"
              style={{ height: 'var(--auth-button-height, 46px)', backgroundColor: 'var(--aph-google-bg)', color: 'var(--aph-text-body)', border: '1.5px solid var(--aph-border)' }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
                <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
                <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
                <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
              </svg>
              {t('googleButton')}
            </button>
          </div>

          <p className="auth-footer-text text-[13px] text-center" style={{ color: 'var(--aph-text-sub)' }}>
            {t('noAccount')}{' '}
            <Link href="/auth/register" className="font-semibold hover:underline" style={{ color: 'var(--aph-text-link)' }}>
              {t('signUpHere')}
            </Link>
          </p>
      </div>
    </AuthPageShell>
  );
}
