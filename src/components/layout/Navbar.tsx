'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/providers/ThemeProvider';
import { useAuth } from '@/providers/AuthProvider';

function HeaderLanguageToggle({ locale }: { locale: string }) {
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (nextLocale: 'de' | 'en') => {
    const segments = pathname.split('/');
    if (segments[1] === 'de' || segments[1] === 'en') {
      segments[1] = nextLocale;
    } else {
      segments.splice(1, 0, nextLocale);
    }

    document.cookie = `NEXT_LOCALE=${nextLocale};path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`;
    window.location.href = segments.join('/') || '/';
  };

  return (
    <div className="dawrni-homy-header__language" aria-label="Switch language" role="group">
      {(['de', 'en'] as const).map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={locale === item}
          onClick={() => switchLocale(item)}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function Navbar({ locale = 'de' }: { locale?: string }) {
  const nav = useTranslations('nav');
  const footer = useTranslations('footer');
  const { theme, toggleTheme } = useTheme();
  const { user, signOut, accountType } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const servicesLinks = [
    { href: `/${locale}/services`, label: footer('services.browse') },
    { href: `/${locale}/companies`, label: nav('companies') },
    { href: `/${locale}/categories`, label: nav('categories') },
  ];

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  const openServicesDropdown = () => {
    if (servicesCloseTimer.current) clearTimeout(servicesCloseTimer.current);
    setServicesOpen(true);
  };

  const scheduleCloseServicesDropdown = () => {
    servicesCloseTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  const isCompany = accountType === 'company';

  const renderAuthActions = () => (
    user ? null : (
      <>
        <Link href={`/${locale}/auth/login`} className="dawrni-homy-header__login" onClick={closeMenus}>
          {nav('login')}
        </Link>
        <Link href={`/${locale}/auth/register`} className="dawrni-homy-header__signup" onClick={closeMenus}>
          {nav('register')}
        </Link>
      </>
    )
  );

  return (
    <header
      data-layout="navbar"
      className="dawrni-homy-header dawrni-homy-header--site theme-main-menu menu-style-one sticky-menu"
    >
      <div className="dawrni-homy-header__inner inner-content gap-one">
        <div className="dawrni-homy-header__bar top-header position-relative">
          <Link href={`/${locale}`} className="dawrni-homy-header__brand" aria-label="Dawrni home">
            Dawrni
          </Link>

          <nav className="dawrni-homy-header__nav navbar navbar-expand-lg p0" aria-label="Main navigation">
            <div
              className="dawrni-homy-header__dropdown"
              onMouseEnter={openServicesDropdown}
              onMouseLeave={scheduleCloseServicesDropdown}
            >
              <Link href={`/${locale}/services`} className="dawrni-homy-header__nav-link dawrni-homy-header__dropdown-trigger">
                {nav('services')}
                <ChevronDown
                  size={14}
                  strokeWidth={2.2}
                  className={servicesOpen ? 'rotated' : undefined}
                  aria-hidden="true"
                />
              </Link>
              <div
                className="dawrni-homy-header__dropdown-menu"
                aria-label="Services menu"
                onMouseEnter={openServicesDropdown}
                onMouseLeave={scheduleCloseServicesDropdown}
                style={servicesOpen ? { opacity: 1, pointerEvents: 'auto', transform: 'translateY(0)' } : undefined}
              >
                {servicesLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setServicesOpen(false)}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link href={`/${locale}/about`} className="dawrni-homy-header__nav-link">
              {footer('company.about')}
            </Link>
            <Link href={`/${locale}/contact`} className="dawrni-homy-header__nav-link">
              {footer('company.contact')}
            </Link>
          </nav>

          <div className="dawrni-homy-header__actions">
            <HeaderLanguageToggle locale={locale} />
            <button
              type="button"
              onClick={toggleTheme}
              className="dawrni-homy-header__icon-button"
              aria-label={nav('toggleTheme')}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className="dawrni-homy-header__auth">{renderAuthActions()}</div>
            {isCompany ? (
              <Link href={`/${locale}/company/dashboard`} className="dawrni-homy-header__business">
                <span>{nav('dashboard')}</span>
                <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            ) : user ? (
              <Link href={`/${locale}/dashboard`} className="dawrni-homy-header__business">
                <span>{nav('myAccount')}</span>
                <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            ) : (
              <Link href={`/${locale}/company/auth/register`} className="dawrni-homy-header__business">
                <span>{footer('company.forCompanies')}</span>
                <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            )}
          </div>

          <button
            type="button"
            className="dawrni-homy-header__mobile-toggle navbar-toggler"
            aria-label={mobileOpen ? nav('closeMenu') : nav('openMenu')}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="dawrni-homy-header__mobile-panel">
            <div className="dawrni-homy-header__mobile-group">
              <span>{nav('services')}</span>
              {servicesLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={closeMenus}>
                  {link.label}
                </Link>
              ))}
            </div>
            {[
              { href: `/${locale}/about`, label: footer('company.about') },
              { href: `/${locale}/contact`, label: footer('company.contact') },
            ].map((link) => (
              <Link key={link.href} href={link.href} onClick={closeMenus}>
                {link.label}
              </Link>
            ))}
            <div className="dawrni-homy-header__mobile-tools">
              <HeaderLanguageToggle locale={locale} />
              <button type="button" onClick={toggleTheme} aria-label={nav('toggleTheme')}>
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
            <div className="dawrni-homy-header__mobile-auth">{renderAuthActions()}</div>
            {isCompany ? (
              <Link href={`/${locale}/company/dashboard`} className="dawrni-homy-header__mobile-cta" onClick={closeMenus}>
                {nav('dashboard')}
                <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            ) : user ? (
              <Link href={`/${locale}/dashboard`} className="dawrni-homy-header__mobile-cta" onClick={closeMenus}>
                {nav('myAccount')}
                <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            ) : (
              <Link href={`/${locale}/company/auth/register`} className="dawrni-homy-header__mobile-cta" onClick={closeMenus}>
                {footer('company.forCompanies')}
                <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
