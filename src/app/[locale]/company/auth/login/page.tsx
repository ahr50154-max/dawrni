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

export default function CompanyLoginPage() {
  const t = useTranslations('companyAuth');
  const tAuth = useTranslations('auth');
  const tLanding = useTranslations('landing');
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') ?? '/company/dashboard';
  const { signIn, signOut, user, accountType } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // If a client-account user lands here while signed in, send them to the
    // client dashboard instead of letting them access the company area.
    if (user && accountType === 'client') {
      router.replace('/dashboard');
      return;
    }
    if (user && accountType === 'company') router.replace(redirect);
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
      // Confirm the account is actually a company member before letting them
      // through. Querying directly avoids waiting on AuthProvider state.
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
        if (!membership) {
          await signOut();
          setError(tAuth('errors.clientAccountOnCompanyLogin'));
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
    { title: 'Reach more customers', desc: tLanding('companyCta.benefit1') },
    { title: 'Manage everything in one place', desc: tLanding('companyCta.benefit2') },
    { title: 'Build trust', desc: tLanding('companyCta.benefit3') },
  ];

  return (
    <AuthPageShell
      eyebrow="For businesses"
      title={t('loginTitle')}
      subtitle={tLanding('companyCta.benefit2')}
      benefits={benefits}
    >
        <div className="auth-content-stack flex flex-col">

          {/* Role toggle */}
          <div className="flex rounded-xl p-[3px]" style={{ backgroundColor: 'var(--aph-bg-toggle)' }}>
            <Link
              href="/auth/login"
              className="flex-1 py-2 text-[13.5px] font-medium text-center rounded-[9px] transition-colors"
              style={{ color: 'var(--aph-text-muted)' }}
            >
              {tAuth('clientTab')}
            </Link>
            <span className="flex-1 py-2 text-[13.5px] font-semibold text-center rounded-[9px] shadow-sm" style={{ backgroundColor: '#f58220', color: 'white' }}>
              {tAuth('companyTab')}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form flex flex-col">
            <div className="auth-field flex flex-col">
              <label className="auth-label">{tAuth('emailLabel')}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (fieldErrors.email) setFieldErrors(p => ({ ...p, email: false })); }}
                placeholder={tAuth('emailPlaceholder')}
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

            <div className="auth-field flex flex-col">
              <label className="auth-label">{tAuth('passwordLabel')}</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); if (fieldErrors.password) setFieldErrors(p => ({ ...p, password: false })); }}
                  placeholder={tAuth('passwordPlaceholder')}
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
                <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--aph-text-muted)' }}>
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end -mt-1">
              <Link href="/auth/forgot-password" className="text-[12.5px] font-medium hover:underline" style={{ color: 'var(--aph-text-link)' }}>
                {tAuth('forgotPasswordLink')}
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
              {tAuth('signInButton')}
            </button>
          </form>

          <p className="auth-footer-text text-[13px] text-center" style={{ color: 'var(--aph-text-sub)' }}>
            {tAuth('noAccount')}{' '}
            <Link href="/company/auth/register" className="font-semibold hover:underline" style={{ color: 'var(--aph-text-link)' }}>
              {tAuth('signUpHere')}
            </Link>
          </p>
        </div>
    </AuthPageShell>
  );
}
