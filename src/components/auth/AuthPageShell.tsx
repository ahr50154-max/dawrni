'use client';

import Link from 'next/link';
import { useEffect, type ReactNode } from 'react';
import { Check } from 'lucide-react';

type AuthBenefit = {
  title: string;
  desc: string;
};

type AuthPageShellProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  benefits: AuthBenefit[];
  children: ReactNode;
  wide?: boolean;
};

export const authInputStyle: React.CSSProperties = {
  height: 'var(--auth-control-height, 44px)',
  backgroundColor: 'var(--aph-bg-input)',
  color: 'var(--aph-text-body)',
  border: '1.5px solid var(--aph-border)',
  borderRadius: 'var(--auth-control-radius, 12px)',
  padding: '0 14px',
  fontSize: 'var(--auth-control-font-size, 14px)',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease',
};

export const authButtonStyle: React.CSSProperties = {
  height: 'var(--auth-button-height, 46px)',
  background: 'linear-gradient(135deg, #f58220, #f2a000)',
  boxShadow: '0 6px 16px rgba(245, 130, 32, 0.18)',
  fontSize: 'var(--auth-button-font-size, 14.5px)',
  letterSpacing: '0.01em',
};

export const authSecondaryButtonStyle: React.CSSProperties = {
  height: 'var(--auth-button-height, 46px)',
  backgroundColor: 'var(--aph-bg-toggle)',
  color: 'var(--aph-text-body)',
  fontSize: 'var(--auth-button-font-size, 14.5px)',
};

export const authFocusStyle = {
  borderColor: '#f58220',
  boxShadow: '0 0 0 3px rgba(245, 130, 32, 0.12)',
};

export const authBlurStyle = {
  borderColor: 'var(--aph-border)',
  boxShadow: 'none',
};

export function AuthPageShell({
  eyebrow = 'Book local services with confidence',
  title,
  subtitle,
  benefits,
  children,
  wide = false,
}: AuthPageShellProps) {
  useEffect(() => {
    document.body.dataset.authPage = 'true';
    return () => { delete document.body.dataset.authPage; };
  }, []);

  return (
    <>
    <style>{`
      nav, footer { display: none !important; }
      main#main-content { padding: 0 !important; }

      /* ===== Auth theme tokens: dark default ===== */
      .auth-shell {
        --aph-bg-page: #15171c;
        --aph-bg-card: #1e2028;
        --aph-bg-input: #252830;
        --aph-bg-toggle: #252830;
        --aph-border: rgba(255,255,255,0.10);
        --aph-text-heading: #f0f1f3;
        --aph-text-body: #f0f1f3;
        --aph-text-sub: #9da3af;
        --aph-text-muted: #9da3af;
        --aph-text-label: #d4d8e0;
        --aph-text-link: #f58220;
        --aph-divider: rgba(255,255,255,0.10);
        --aph-error-text: #fca5a5;
        --aph-error-bg: rgba(239,68,68,0.15);
        --aph-google-bg: #1e2028;
        --aph-google-hover: #252830;
        --aph-step-inactive: rgba(255,255,255,0.12);
        --aph-upload-bg: #252830;
        --aph-success-bg: rgba(245,130,32,0.15);
      }

      /* ===== Light theme override ===== */
      [data-theme="light"] .auth-shell {
        --aph-bg-page: #fbfaf7;
        --aph-bg-card: #ffffff;
        --aph-bg-input: #fffdfa;
        --aph-bg-toggle: #f4eee6;
        --aph-border: #ead7bf;
        --aph-text-heading: #111827;
        --aph-text-body: #182033;
        --aph-text-sub: #536176;
        --aph-text-muted: #6b7890;
        --aph-text-label: #243047;
        --aph-text-link: #d96e15;
        --aph-divider: #ead7bf;
        --aph-error-text: #b42318;
        --aph-error-bg: #fff1f0;
        --aph-google-bg: #fffdfa;
        --aph-google-hover: #fdf6ec;
        --aph-step-inactive: #ead7bf;
        --aph-upload-bg: #fffdfa;
        --aph-success-bg: #fff2df;
      }

      body[data-auth-page="true"] { background: var(--aph-bg-page, #15171c) !important; }

      /* ===== Defaults (mobile-first) ===== */
      .auth-shell {
        --auth-control-height: 44px;
        --auth-button-height: 46px;
        --auth-control-radius: 12px;
        --auth-control-font-size: 14px;
        --auth-button-font-size: 14.5px;
        --auth-label-font-size: 13px;
        --auth-field-gap: 6px;
        --auth-form-gap: 13px;
        --auth-stack-gap: 16px;
      }
      .auth-content-stack { gap: var(--auth-stack-gap); }
      .auth-form { gap: var(--auth-form-gap); }
      .auth-field { gap: var(--auth-field-gap); }
      .auth-label {
        font-size: var(--auth-label-font-size);
        font-weight: 600;
        color: var(--aph-text-label);
        line-height: 1.25;
      }

      /* ===== Custom checkbox ===== */
      .auth-check {
        position: relative;
        width: 20px;
        height: 20px;
        flex-shrink: 0;
        border-radius: 6px;
        border: 1.5px solid var(--aph-border);
        background-color: var(--aph-bg-input);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background-color .15s, border-color .15s, box-shadow .15s;
        cursor: pointer;
      }
      .auth-check input {
        position: absolute; inset: 0;
        opacity: 0; cursor: pointer; margin: 0;
      }
      .auth-check svg { opacity: 0; transition: opacity .15s; }
      .auth-check input:checked ~ svg { opacity: 1; }
      .auth-check:has(input:checked) {
        background-color: #f58220;
        border-color: #f58220;
      }
      .auth-check:has(input:focus-visible) {
        box-shadow: 0 0 0 3px rgba(245,130,32,0.18);
      }

      /* ===== Desktop ===== */
      @media (min-width: 1024px) {
        html, body { overflow: hidden !important; }
        .auth-shell { height: 100vh; overflow: hidden; }
        .auth-shell-panel,
        .auth-shell-main { height: 100vh; min-height: 0; overflow: hidden; }

        .auth-shell {
          --auth-control-height: 44px;
          --auth-button-height: 46px;
          --auth-control-radius: 12px;
          --auth-control-font-size: 14px;
          --auth-button-font-size: 14.5px;
          --auth-label-font-size: 13px;
          --auth-field-gap: 6px;
          --auth-form-gap: 13px;
          --auth-stack-gap: 18px;
        }
        .auth-card {
          max-height: calc(100vh - 40px);
          overflow: hidden;
          padding: 32px 36px !important;
        }
        .auth-card-wide { padding: 26px 36px !important; }
        .auth-heading { margin-bottom: 20px !important; }
        .auth-heading h1 { font-size: 24px !important; line-height: 1.12 !important; }
        .auth-heading p { margin-top: 5px !important; font-size: 13px !important; line-height: 1.45 !important; }
        .auth-card-wide .auth-heading { margin-bottom: 14px !important; }
        .auth-card-wide .auth-heading h1 { font-size: 22px !important; line-height: 1.1 !important; }
        .auth-card-wide .auth-heading p { margin-top: 4px !important; font-size: 12.5px !important; line-height: 1.4 !important; }
        .auth-footer-text { font-size: 13px !important; line-height: 1.45 !important; }
      }

      /* ===== Desktop, shorter screens ===== */
      @media (min-width: 1024px) and (max-height: 820px) {
        .auth-shell {
          --auth-control-height: 40px;
          --auth-button-height: 42px;
          --auth-control-radius: 11px;
          --auth-control-font-size: 13.5px;
          --auth-button-font-size: 14px;
          --auth-label-font-size: 12.5px;
          --auth-field-gap: 5px;
          --auth-form-gap: 10px;
          --auth-stack-gap: 13px;
        }
        .auth-shell-main { padding-top: 10px !important; padding-bottom: 10px !important; }
        .auth-card {
          max-height: calc(100vh - 20px);
          padding: 22px 30px !important;
          border-radius: 20px !important;
        }
        .auth-card-wide {
          padding: 18px 28px !important;
          max-width: min(500px, calc(100vw - 80px)) !important;
        }
        .auth-heading { margin-bottom: 14px !important; }
        .auth-heading h1 { font-size: 21px !important; line-height: 1.1 !important; }
        .auth-heading p { margin-top: 4px !important; font-size: 12.5px !important; line-height: 1.4 !important; }
        .auth-card-wide .auth-heading { margin-bottom: 10px !important; }
        .auth-card-wide .auth-heading h1 { font-size: 19px !important; }
        .auth-footer-text { font-size: 12px !important; line-height: 1.3 !important; margin-top: 0 !important; }
        .auth-shell-panel { padding: 30px 44px !important; }
        .auth-benefits { margin-top: 40px !important; gap: 22px !important; }
        .auth-benefit-title { font-size: 19px !important; line-height: 1.15 !important; }
        .auth-benefit-desc { margin-top: 7px !important; font-size: 13px !important; line-height: 1.5 !important; font-weight: 600 !important; }
      }

      /* ===== Desktop, very short ===== */
      @media (min-width: 1024px) and (max-height: 720px) {
        .auth-shell {
          --auth-control-height: 36px;
          --auth-button-height: 40px;
          --auth-control-font-size: 13px;
          --auth-button-font-size: 13.5px;
          --auth-label-font-size: 12px;
          --auth-field-gap: 4px;
          --auth-form-gap: 8px;
          --auth-stack-gap: 10px;
        }
        .auth-card { padding: 14px 26px !important; border-radius: 18px !important; }
        .auth-card-wide { padding: 12px 26px !important; }
        .auth-heading { margin-bottom: 10px !important; }
        .auth-heading h1 { font-size: 19px !important; }
        .auth-heading p { margin-top: 3px !important; font-size: 11.5px !important; line-height: 1.3 !important; }
        .auth-card-wide .auth-heading h1 { font-size: 18px !important; }
        .auth-benefits { margin-top: 28px !important; gap: 14px !important; }
        .auth-benefit-title { font-size: 17px !important; }
        .auth-benefit-desc { margin-top: 5px !important; font-size: 12px !important; line-height: 1.4 !important; }
      }
    `}</style>
    <div className="auth-shell min-h-screen lg:grid lg:grid-cols-[minmax(430px,48vw)_1fr]" style={{ backgroundColor: 'var(--aph-bg-page)' }}>
      <aside className="auth-shell-panel relative hidden min-h-screen overflow-hidden px-14 py-12 text-white lg:flex lg:flex-col xl:px-20">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 14%, rgba(255, 214, 119, 0.44), transparent 27%), radial-gradient(circle at 82% 25%, rgba(255, 255, 255, 0.18), transparent 24%), linear-gradient(135deg, #27110c 0%, #6f2915 31%, #f58220 68%, #ffd36b 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              'linear-gradient(90deg, rgba(21, 23, 28, 0.58), rgba(74, 24, 10, 0.12) 54%, rgba(255, 178, 67, 0.16))',
          }}
        />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-24 top-1/2 h-80 w-80 rounded-full bg-[#15171c]/25 blur-3xl" />

        <Link href="/" className="relative flex items-center gap-4 hover:opacity-90 transition-opacity">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl font-black text-[#c94e11] shadow-[0_18px_50px_rgba(61,20,8,0.26)]">
            D
          </div>
          <div>
            <p className="text-[26px] font-black leading-none tracking-normal">Dawrni</p>
            <p className="mt-2 text-[16px] font-semibold leading-6 text-white/82">{eyebrow}</p>
          </div>
        </Link>

        <div className="auth-benefits relative mt-20 flex max-w-lg flex-col gap-14 xl:mt-24" style={{ fontFamily: 'Manrope, Inter, ui-sans-serif, system-ui, sans-serif' }}>
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-5">
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#f58220] shadow-[0_12px_28px_rgba(74,24,10,0.2)]">
                <Check size={18} strokeWidth={3} />
              </div>
              <div>
                <p className="auth-benefit-title text-[23px] font-extrabold leading-[1.16] tracking-normal xl:text-[24px]">{benefit.title}</p>
                <p className="auth-benefit-desc mt-2.5 max-w-md text-[15px] font-semibold leading-7 text-white/82">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative mt-auto flex gap-8 text-sm font-semibold text-white/80">
          <Link href="/about" className="transition-colors hover:text-white">About</Link>
          <Link href="/terms" className="transition-colors hover:text-white">Terms &amp; Conditions</Link>
          <Link href="/contact" className="transition-colors hover:text-white">Contact</Link>
        </div>
      </aside>

      <main className="auth-shell-main flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:py-5">
        <section
          className={`auth-card w-full ${wide ? 'auth-card-wide max-w-[500px]' : 'max-w-[440px]'} rounded-[26px] border p-6 shadow-[0_10px_36px_rgba(0,0,0,0.12)] sm:p-8`}
          style={{ backgroundColor: 'var(--aph-bg-card)', borderColor: 'var(--aph-border)' }}
        >
          <Link href="/" className="mb-5 flex items-center gap-2.5 lg:hidden hover:opacity-80 transition-opacity">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black text-white" style={{ backgroundColor: '#f58220' }}>
              D
            </div>
            <div>
              <p className="text-sm font-black leading-tight" style={{ color: 'var(--aph-text-heading)' }}>Dawrni</p>
              <p className="text-[11px] font-medium" style={{ color: 'var(--aph-text-muted)' }}>{eyebrow}</p>
            </div>
          </Link>

          <div className="auth-heading mb-5 text-center">
            <h1 className="text-[23px] font-black leading-[1.1] sm:text-[26px]" style={{ color: 'var(--aph-text-heading)' }}>{title}</h1>
            <p className="mt-1.5 text-[13px] leading-5" style={{ color: 'var(--aph-text-sub)' }}>{subtitle}</p>
          </div>

          {children}
        </section>
      </main>
    </div>
    </>
  );
}
