'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Eye, EyeOff, Loader2, Upload, Check, X } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/browser';
import { apiClient } from '@/lib/api/client';
import {
  AuthPageShell,
  authBlurStyle,
  authButtonStyle,
  authFocusStyle,
  authInputStyle,
  authSecondaryButtonStyle,
} from '@/components/auth/AuthPageShell';

type Step = 1 | 2 | 3;

export default function CompanyRegisterPage() {
  const t = useTranslations('companyAuth');
  const tAuth = useTranslations('auth');
  const tLanding = useTranslations('landing');
  const router = useRouter();

  const [step, setStep] = useState<Step>(1);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});

  // Step 1: Account
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Step 2: Business
  const [companyName, setCompanyName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('DE');

  // Step 3: Logo
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const inputStyle = authInputStyle;
  const focusField = (target: HTMLInputElement | HTMLTextAreaElement) => {
    target.style.borderColor = authFocusStyle.borderColor;
    target.style.boxShadow = authFocusStyle.boxShadow;
  };
  const blurField = (target: HTMLInputElement | HTMLTextAreaElement, hasError?: boolean) => {
    target.style.borderColor = hasError ? '#ef4444' : authBlurStyle.borderColor;
    target.style.boxShadow = authBlurStyle.boxShadow;
  };

  const pwStrength = (pw: string) => {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  };

  const strengthLabel = ['', tAuth('passwordStrengthWeak'), tAuth('passwordStrengthFair'), tAuth('passwordStrengthGood'), tAuth('passwordStrengthStrong')];
  const strengthColor = ['', '#ef4444', '#f59e0b', '#3b82f6', '#22c55e'];
  const strength = pwStrength(password);
  const benefits = [
    { title: 'Reach more customers', desc: tLanding('companyCta.benefit1') },
    { title: 'Manage everything in one place', desc: tLanding('companyCta.benefit2') },
    { title: 'Build trust', desc: tLanding('companyCta.benefit3') },
  ];

  const handleStep1 = () => {
    const fe: Record<string, boolean> = {};
    if (!email) fe.email = true;
    if (!password) fe.password = true;
    if (!confirmPw) fe.confirmPw = true;
    if (Object.keys(fe).length > 0) { setFieldErrors(fe); setError(''); return; }
    setFieldErrors({});
    if (password.length < 8) { setError(tAuth('errors.passwordTooShort')); return; }
    if (password !== confirmPw) { setError(tAuth('errors.passwordMismatch')); return; }
    if (!agreedToTerms) { setError(tAuth('errors.termsRequired')); return; }
    setError('');
    setStep(2);
  };

  const handleStep2 = () => {
    const fe: Record<string, boolean> = {};
    if (!companyName) fe.companyName = true;
    if (!ownerName) fe.ownerName = true;
    if (!city) fe.city = true;
    if (!country) fe.country = true;
    if (Object.keys(fe).length > 0) { setFieldErrors(fe); setError(''); return; }
    setFieldErrors({});
    setError('');
    setStep(3);
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setLogoPreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signUpError } = await supabase.auth.signUp({ email, password });
      if (signUpError) throw signUpError;

      const formData = new FormData();
      formData.append('name', companyName);
      formData.append('owner_name', ownerName);
      formData.append('description', description);
      formData.append('address', address);
      formData.append('city', city);
      formData.append('country', country);
      if (logoFile) formData.append('logo', logoFile);

      await apiClient.post('/companies/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      router.replace('/company/subscription');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthPageShell
      eyebrow="For businesses"
      title={t('registerTitle')}
      subtitle={tLanding('companyCta.benefit1')}
      benefits={benefits}
      wide
    >
      <div className="auth-content-stack flex flex-col">
        {/* Role toggle */}
        <div className="flex rounded-xl p-[3px]" style={{ backgroundColor: 'var(--aph-bg-toggle)' }}>
          <Link
            href="/auth/register"
            className="flex-1 rounded-[9px] py-2 text-center text-[13.5px] font-medium transition-colors"
            style={{ color: 'var(--aph-text-muted)' }}
          >
            {tAuth('clientTab')}
          </Link>
          <span
            className="flex-1 rounded-[9px] py-2 text-center text-[13.5px] font-semibold shadow-sm"
            style={{ backgroundColor: '#f58220', color: 'white' }}
          >
            {tAuth('companyTab')}
          </span>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center justify-center">
          {([1, 2, 3] as Step[]).map((s) => (
            <div key={s} className="flex items-center">
              <div className="flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 transition-colors"
                  style={{
                    backgroundColor: step >= s ? '#f58220' : 'var(--aph-step-inactive)',
                    color: step >= s ? 'white' : 'var(--aph-text-muted)',
                  }}
                >
                  {step > s ? <Check size={11} strokeWidth={3} /> : s}
                </div>
                <span className="text-[12px] font-semibold" style={{ color: step >= s ? 'var(--aph-text-label)' : 'var(--aph-text-muted)' }}>
                  {s === 1 ? t('step1') : s === 2 ? t('step2') : t('step3')}
                </span>
              </div>
              {s < 3 && <div className="w-8 h-px mx-3" style={{ backgroundColor: step > s ? '#f58220' : 'var(--aph-step-inactive)' }} />}
            </div>
          ))}
        </div>

        {error && <p className="rounded-lg px-3 py-2 text-center text-[13px]" style={{ color: 'var(--aph-error-text)', backgroundColor: 'var(--aph-error-bg)' }}>{error}</p>}

        {/* Step 1 */}
        {step === 1 && (
          <div className="auth-form flex flex-col">
            <div className="auth-field flex flex-col">
              <label className="auth-label">{tAuth('emailLabel')}</label>
              <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); if (fieldErrors.email) setFieldErrors(p => ({ ...p, email: false })); }} onFocus={(e) => focusField(e.target)} onBlur={(e) => blurField(e.target, fieldErrors.email)} placeholder={tAuth('emailPlaceholder')} style={{ ...inputStyle, ...(fieldErrors.email ? { borderColor: '#ef4444' } : {}) }} />
            </div>
            <div className="auth-field flex flex-col">
              <label className="auth-label">{tAuth('passwordLabel')}</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value); if (fieldErrors.password) setFieldErrors(p => ({ ...p, password: false })); }} onFocus={(e) => focusField(e.target)} onBlur={(e) => blurField(e.target, fieldErrors.password)} placeholder={tAuth('passwordPlaceholder')} style={{ ...inputStyle, paddingRight: 48, ...(fieldErrors.password ? { borderColor: '#ef4444' } : {}) }} />
                <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--aph-text-muted)' }}>
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {password && (
                <div className="flex items-center gap-2.5 mt-1.5">
                  <div className="flex gap-1 flex-1">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="h-1 flex-1 rounded-full transition-colors" style={{ backgroundColor: i <= strength ? strengthColor[strength] : 'var(--aph-border)' }} />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold" style={{ color: strengthColor[strength] }}>{strengthLabel[strength]}</span>
                </div>
              )}
            </div>
            <div className="auth-field flex flex-col">
              <label className="auth-label">{tAuth('confirmPasswordLabel')}</label>
              <div className="relative">
                <input type={showConfirm ? 'text' : 'password'} value={confirmPw} onChange={(e) => { setConfirmPw(e.target.value); if (fieldErrors.confirmPw) setFieldErrors(p => ({ ...p, confirmPw: false })); }} onFocus={(e) => focusField(e.target)} onBlur={(e) => blurField(e.target, fieldErrors.confirmPw)} placeholder={tAuth('confirmPasswordPlaceholder')} style={{ ...inputStyle, paddingRight: 48, ...(fieldErrors.confirmPw ? { borderColor: '#ef4444' } : {}) }} />
                <button type="button" onClick={() => setShowConfirm(v => !v)} className="absolute right-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--aph-text-muted)' }}>
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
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
                {tAuth('termsAgreement')}{' '}
                <Link href="/terms" className="font-semibold hover:underline" style={{ color: 'var(--aph-text-link)' }} target="_blank">
                  {tAuth('termsLink')}
                </Link>
                {' '}{tAuth('andText')}{' '}
                <Link href="/privacy" className="font-semibold hover:underline" style={{ color: 'var(--aph-text-link)' }} target="_blank">
                  {tAuth('privacyLink')}
                </Link>
              </span>
            </label>

            <button type="button" onClick={handleStep1} className="flex items-center justify-center font-bold text-white rounded-xl transition-all hover:opacity-95 hover:-translate-y-px mt-1" style={authButtonStyle}>
              {t('nextButton')}
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="auth-form flex flex-col">
            <div className="auth-field flex flex-col">
              <label className="auth-label">{t('companyNameLabel')}</label>
              <input value={companyName} onChange={(e) => { setCompanyName(e.target.value); if (fieldErrors.companyName) setFieldErrors(p => ({ ...p, companyName: false })); }} onFocus={(e) => focusField(e.target)} onBlur={(e) => blurField(e.target, fieldErrors.companyName)} placeholder={t('companyNamePlaceholder')} style={{ ...inputStyle, ...(fieldErrors.companyName ? { borderColor: '#ef4444' } : {}) }} />
            </div>
            <div className="auth-field flex flex-col">
              <label className="auth-label">{t('ownerNameLabel')}</label>
              <input value={ownerName} onChange={(e) => { setOwnerName(e.target.value); if (fieldErrors.ownerName) setFieldErrors(p => ({ ...p, ownerName: false })); }} onFocus={(e) => focusField(e.target)} onBlur={(e) => blurField(e.target, fieldErrors.ownerName)} placeholder={t('ownerNamePlaceholder')} style={{ ...inputStyle, ...(fieldErrors.ownerName ? { borderColor: '#ef4444' } : {}) }} />
            </div>
            <div className="auth-field flex flex-col">
              <label className="auth-label">{t('descriptionLabel')}</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onFocus={(e) => focusField(e.target)}
                onBlur={(e) => blurField(e.target)}
                placeholder={t('descriptionPlaceholder')}
                rows={2}
                style={{ ...inputStyle, height: 'auto', padding: '10px 14px', resize: 'none', lineHeight: 1.45 }}
              />
            </div>
            <div className="auth-field flex flex-col">
              <label className="auth-label">{t('addressLabel')}</label>
              <input value={address} onChange={(e) => setAddress(e.target.value)} onFocus={(e) => focusField(e.target)} onBlur={(e) => blurField(e.target)} placeholder={t('addressPlaceholder')} style={inputStyle} />
            </div>
            <div className="flex gap-3">
              <div className="auth-field flex flex-col flex-1">
                <label className="auth-label">{t('cityLabel')}</label>
                <input value={city} onChange={(e) => { setCity(e.target.value); if (fieldErrors.city) setFieldErrors(p => ({ ...p, city: false })); }} onFocus={(e) => focusField(e.target)} onBlur={(e) => blurField(e.target, fieldErrors.city)} placeholder={t('cityPlaceholder')} style={{ ...inputStyle, ...(fieldErrors.city ? { borderColor: '#ef4444' } : {}) }} />
              </div>
              <div className="auth-field flex flex-col w-24">
                <label className="auth-label">{t('countryLabel')}</label>
                <input value={country} onChange={(e) => { setCountry(e.target.value); if (fieldErrors.country) setFieldErrors(p => ({ ...p, country: false })); }} onFocus={(e) => focusField(e.target)} onBlur={(e) => blurField(e.target, fieldErrors.country)} placeholder="DE" style={{ ...inputStyle, ...(fieldErrors.country ? { borderColor: '#ef4444' } : {}) }} maxLength={2} />
              </div>
            </div>
            <div className="flex gap-3 mt-1">
              <button type="button" onClick={() => { setStep(1); setFieldErrors({}); setError(''); }} className="flex-1 flex items-center justify-center font-semibold rounded-xl transition-colors hover:bg-[#ebe2d3]" style={authSecondaryButtonStyle}>
                {t('backButton')}
              </button>
              <button type="button" onClick={handleStep2} className="flex-1 flex items-center justify-center font-bold text-white rounded-xl transition-all hover:opacity-95 hover:-translate-y-px" style={authButtonStyle}>
                {t('nextButton')}
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="auth-form flex flex-col">
            <div className="auth-field flex flex-col">
              <label className="auth-label">{t('logoLabel')}</label>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoChange} />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed transition-colors hover:bg-[#fdf6ec]"
                style={{ height: 110, borderColor: 'var(--aph-border)', backgroundColor: 'var(--aph-upload-bg)' }}
              >
                {logoPreview ? (
                  <div className="relative">
                    <img src={logoPreview} alt="logo preview" className="h-16 w-16 rounded-xl object-cover" />
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setLogoFile(null); setLogoPreview(null); }}
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: '#ef4444', color: 'white' }}
                    >
                      <X size={10} />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload size={22} style={{ color: 'var(--aph-text-muted)' }} />
                    <span className="text-[13px]" style={{ color: 'var(--aph-text-sub)' }}>{t('uploadLogo')}</span>
                  </>
                )}
              </button>
            </div>
            <div className="flex gap-3 mt-1">
              <button type="button" onClick={() => { setStep(2); setFieldErrors({}); setError(''); }} className="flex-1 flex items-center justify-center font-semibold rounded-xl transition-colors hover:bg-[#ebe2d3]" style={authSecondaryButtonStyle}>
                {t('backButton')}
              </button>
              <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 font-bold text-white rounded-xl transition-all hover:opacity-95 hover:-translate-y-px disabled:opacity-60 disabled:translate-y-0" style={authButtonStyle}>
                {loading && <Loader2 size={16} className="animate-spin" />}
                {t('submitButton')}
              </button>
            </div>
          </form>
        )}

        <p className="auth-footer-text text-[13px] text-center" style={{ color: 'var(--aph-text-sub)' }}>
          {tAuth('hasAccount')}{' '}
          <Link href="/company/auth/login" className="font-semibold hover:underline" style={{ color: 'var(--aph-text-link)' }}>{tAuth('signInHere')}</Link>
        </p>
      </div>
    </AuthPageShell>
  );
}
