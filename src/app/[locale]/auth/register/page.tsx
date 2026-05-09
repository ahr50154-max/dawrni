'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/browser';
import {
  AuthPageShell,
  authBlurStyle,
  authButtonStyle,
  authFocusStyle,
  authInputStyle,
} from '@/components/auth/AuthPageShell';

type Step = 'form' | 'otp';

function getStrength(pw: string): 0 | 1 | 2 | 3 {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return Math.min(3, score) as 0 | 1 | 2 | 3;
}

function AuthInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const hasError = props.style?.borderColor === '#ef4444';
  return (
    <input
      {...props}
      style={{ ...authInputStyle, ...(props.style ?? {}) }}
      onFocus={(e) => {
        e.target.style.borderColor = authFocusStyle.borderColor;
        e.target.style.boxShadow = authFocusStyle.boxShadow;
        props.onFocus?.(e);
      }}
      onBlur={(e) => {
        e.target.style.borderColor = hasError ? '#ef4444' : authBlurStyle.borderColor;
        e.target.style.boxShadow = authBlurStyle.boxShadow;
        props.onBlur?.(e);
      }}
    />
  );
}

export default function RegisterPage() {
  const t = useTranslations('auth');
  const tLanding = useTranslations('landing');
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();

  const [step, setStep] = useState<Step>('form');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [countdown, setCountdown] = useState(60);
  const [verifying, setVerifying] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (step !== 'otp') return;
    const interval = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(interval);
  }, [step]);

  const pwStrength = getStrength(password);
  const strengthLabels = [t('passwordStrengthWeak'), t('passwordStrengthFair'), t('passwordStrengthGood'), t('passwordStrengthStrong')];
  const strengthColors = ['#ef4444', '#f59e0b', '#3b82f6', '#22c55e'];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const fe: Record<string, boolean> = {};
    if (!fullName) fe.fullName = true;
    if (!email) fe.email = true;
    if (!password) fe.password = true;
    if (Object.keys(fe).length > 0) { setFieldErrors(fe); return; }
    setFieldErrors({});
    if (password.length < 8) { setError(t('errors.passwordTooShort')); return; }
    if (password !== confirmPw) { setError(t('errors.passwordMismatch')); return; }
    if (!agreedToTerms) { setError(t('errors.termsRequired')); return; }
    setLoading(true);
    try {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, phone } },
      });
      if (signUpError) throw signUpError;
      setStep('otp');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    const char = value.slice(-1);
    const next = [...otp];
    next[index] = char;
    setOtp(next);
    if (char && index < 5) otpRefs.current[index + 1]?.focus();
    if (!char && index > 0) otpRefs.current[index - 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const verifyOtp = useCallback(async () => {
    const code = otp.join('');
    if (code.length < 6) return;
    setVerifying(true);
    setOtpError('');
    try {
      const { error: verifyError } = await supabase.auth.verifyOtp({ email, token: code, type: 'signup' });
      if (verifyError) throw verifyError;
      router.replace('/dashboard');
    } catch (err: unknown) {
      setOtpError(err instanceof Error ? err.message : 'Verification failed');
      setOtp(['', '', '', '', '', '']);
      otpRefs.current[0]?.focus();
    } finally {
      setVerifying(false);
    }
  }, [otp, email, supabase, router]);

  useEffect(() => {
    if (!otp.every((d) => d !== '')) return;
    const timeout = window.setTimeout(() => {
      void verifyOtp();
    }, 0);
    return () => window.clearTimeout(timeout);
  }, [otp, verifyOtp]);

  const resendOtp = async () => {
    setCountdown(60);
    await supabase.auth.resend({ email, type: 'signup' });
  };

  const benefits = [
    { title: tLanding('howItWorks.step1Title'), desc: tLanding('howItWorks.step1Desc') },
    { title: tLanding('howItWorks.step2Title'), desc: tLanding('howItWorks.step2Desc') },
    { title: tLanding('howItWorks.step3Title'), desc: tLanding('howItWorks.step3Desc') },
  ];

  /* ── OTP step ── */
  if (step === 'otp') {
    return (
      <AuthPageShell
        eyebrow={tLanding('hero.subline').split('—')[0].trim()}
        title={t('otpTitle')}
        subtitle={t('otpBody', { phone: email })}
        benefits={benefits}
      >
          <div className="flex flex-col gap-8">
            <div className="flex gap-3 justify-center">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { otpRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  className="text-center text-2xl font-bold rounded-2xl"
                  style={{
                    width: 56,
                    height: 64,
                    backgroundColor: 'var(--aph-bg-input)',
                    color: 'var(--aph-text-body)',
                    border: digit ? '2px solid #f58220' : '1.5px solid var(--aph-border)',
                    outline: 'none',
                    transition: 'border-color 0.15s',
                  }}
                />
              ))}
            </div>

            {otpError && (
              <p className="text-sm text-center py-2 px-3 rounded-lg" style={{ color: 'var(--aph-error-text)', backgroundColor: 'var(--aph-error-bg)' }}>
                {otpError}
              </p>
            )}

            {verifying && (
              <div className="flex justify-center">
                <Loader2 size={28} className="animate-spin" style={{ color: '#f58220' }} />
              </div>
            )}

            <div className="text-center">
              {countdown > 0 ? (
                <span className="text-sm" style={{ color: 'var(--aph-text-sub)' }}>{t('otpCountdown', { seconds: countdown })}</span>
              ) : (
                <button onClick={resendOtp} className="text-sm font-semibold hover:underline" style={{ color: 'var(--aph-text-link)' }}>
                  {t('otpResend')}
                </button>
              )}
            </div>
          </div>
      </AuthPageShell>
    );
  }

  /* ── Register form step ── */
  return (
    <AuthPageShell
      eyebrow={tLanding('hero.subline').split('—')[0].trim()}
      title={t('registerTitle')}
      subtitle={tLanding('hero.subline')}
      benefits={benefits}
      wide
    >
        <div className="auth-content-stack flex flex-col">

          {/* Role toggle */}
          <div className="flex rounded-xl p-[3px]" style={{ backgroundColor: 'var(--aph-bg-toggle)' }}>
            <span className="flex-1 py-2 text-[13.5px] font-semibold text-center rounded-[9px] shadow-sm" style={{ backgroundColor: '#f58220', color: 'white' }}>
              {t('clientTab')}
            </span>
            <Link
              href="/company/auth/register"
              className="flex-1 py-2 text-[13.5px] font-medium text-center rounded-[9px] transition-colors"
              style={{ color: 'var(--aph-text-muted)' }}
            >
              {t('companyTab')}
            </Link>
          </div>

          <form onSubmit={handleRegister} className="auth-form flex flex-col">
            {/* Full name */}
            <div className="auth-field flex flex-col">
              <label className="auth-label">{t('fullNameLabel')}</label>
              <AuthInput type="text" value={fullName} onChange={(e) => { setFullName(e.target.value); if (fieldErrors.fullName) setFieldErrors(p => ({ ...p, fullName: false })); }} placeholder={t('fullNamePlaceholder')} autoComplete="name" style={fieldErrors.fullName ? { borderColor: '#ef4444' } : {}} />
            </div>

            {/* Email */}
            <div className="auth-field flex flex-col">
              <label className="auth-label">{t('emailLabel')}</label>
              <AuthInput type="email" value={email} onChange={(e) => { setEmail(e.target.value); if (fieldErrors.email) setFieldErrors(p => ({ ...p, email: false })); }} placeholder={t('emailPlaceholder')} autoComplete="email" style={fieldErrors.email ? { borderColor: '#ef4444' } : {}} />
            </div>

            {/* Phone */}
            <div className="auth-field flex flex-col">
              <label className="auth-label">{t('phoneLabel')}</label>
              <AuthInput type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t('phonePlaceholder')} autoComplete="tel" />
            </div>

            {/* Password */}
            <div className="auth-field flex flex-col">
              <label className="auth-label">{t('passwordLabel')}</label>
              <div className="relative">
                <AuthInput
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); if (fieldErrors.password) setFieldErrors(p => ({ ...p, password: false })); }}
                  placeholder={t('passwordPlaceholder')}
                  autoComplete="new-password"
                  style={{ paddingRight: 48, ...(fieldErrors.password ? { borderColor: '#ef4444' } : {}) }}
                />
                <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--aph-text-muted)' }}>
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {password && (
                <div className="flex items-center gap-2.5 mt-1.5">
                  <div className="flex gap-1 flex-1">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className="h-1 flex-1 rounded-full transition-colors" style={{ backgroundColor: i <= pwStrength ? strengthColors[pwStrength] : 'var(--aph-border)' }} />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold shrink-0" style={{ color: strengthColors[pwStrength] }}>{strengthLabels[pwStrength]}</span>
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div className="auth-field flex flex-col">
              <label className="auth-label">{t('confirmPasswordLabel')}</label>
              <AuthInput type="password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} placeholder={t('confirmPasswordPlaceholder')} autoComplete="new-password" />
            </div>

            {/* Terms checkbox */}
            <label className="flex items-start gap-2.5 cursor-pointer select-none mt-0.5">
              <span className="auth-check mt-0.5">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                />
                <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                  <path d="M1 4L4 7.5L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="text-[13px] leading-[1.5]" style={{ color: 'var(--aph-text-sub)' }}>
                {t('termsAgreement')}{' '}
                <Link href="/terms" className="font-semibold hover:underline" style={{ color: 'var(--aph-text-link)' }} target="_blank">
                  {t('termsLink')}
                </Link>
                {' '}{t('andText')}{' '}
                <Link href="/privacy" className="font-semibold hover:underline" style={{ color: 'var(--aph-text-link)' }} target="_blank">
                  {t('privacyLink')}
                </Link>
              </span>
            </label>

            {error && (
              <p className="text-[13px] text-center py-2 px-3 rounded-lg" style={{ color: 'var(--aph-error-text)', backgroundColor: 'var(--aph-error-bg)' }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 font-bold text-white rounded-xl transition-all hover:opacity-95 hover:-translate-y-px disabled:opacity-60 disabled:translate-y-0 mt-1"
              style={authButtonStyle}
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {t('signUpButton')}
            </button>
          </form>

          <p className="auth-footer-text text-[13px] text-center" style={{ color: 'var(--aph-text-sub)' }}>
            {t('hasAccount')}{' '}
            <Link href="/auth/login" className="font-semibold hover:underline" style={{ color: 'var(--aph-text-link)' }}>
              {t('signInHere')}
            </Link>
          </p>
        </div>
    </AuthPageShell>
  );
}
