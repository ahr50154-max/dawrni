'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Moon, Sun } from 'lucide-react';
import {
  ServiceIcon,
  Setting06Icon,
  PaintBrush01Icon,
  ElectricHome01Icon,
  BulbIcon,
  CleaningBucketIcon,
  HandSanitizerIcon,
  DeliveryTruck01Icon,
  DeliveryBox01Icon,
  HairDryerIcon,
  MagicWand01Icon,
  BookOpen01Icon,
  Mortarboard01Icon,
  GraduationScrollIcon,
  Camera01Icon,
  CameraTripodIcon,
  ChefHatIcon,
  BirthdayCakeIcon,
  ComputerIcon,
  LaptopIcon,
  CodeIcon,
  Home01Icon,
  Building02Icon,
  AiSearchIcon,
  Chatting01Icon,
  Store04Icon,
} from 'hugeicons-react';
import { useAuth } from '@/providers/AuthProvider';
import { useTheme } from '@/providers/ThemeProvider';
import type { Category } from '@/types';

type IconType = typeof ServiceIcon;

const HOMY_STYLESHEETS = [
  '/assets/css/bootstrap.min.css',
  '/assets/fonts/bootstrap-icons-1.11.1/font/bootstrap-icons.min.css',
  '/assets/fonts/font-awesome-6.4.2/css/all.css',
  '/assets/css/nice-select.css',
  '/assets/css/custom-animation.css',
  '/assets/css/style.css',
  '/assets/css/responsive.css',
];

const HOMY_DARK_MODE_STYLE_ID = 'dawrni-homy-dark-mode';

const HOMY_DARK_MODE_CSS = `
body[data-homy-home="true"] .search-wrapper-one .search-btn {
  background: #f58220 !important;
  color: #ffffff !important;
  border-color: #f58220 !important;
  box-shadow: none !important;
}
body[data-homy-home="true"] .search-wrapper-one .search-btn:hover,
body[data-homy-home="true"] .search-wrapper-one .search-btn:focus {
  background: #ff6725 !important;
  border-color: #ff6725 !important;
  color: #ffffff !important;
}
body[data-homy-home="true"] .dawrni-benefit-icon {
  display: inline-flex !important;
  width: 124px !important;
  height: 124px !important;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(17, 19, 24, 0.22);
  border-radius: 999px;
  background: rgba(245, 130, 32, 0.08);
  color: #111318;
}
body[data-homy-home="true"] .dawrni-benefit-icon svg {
  width: 56px;
  height: 56px;
  stroke-width: 1.55;
}
html[data-theme="dark"] body[data-homy-home="true"] {
  --homy-bg: #15171c;
  --homy-panel: #1c1f27;
  --homy-panel-soft: rgba(255, 255, 255, 0.035);
  --homy-panel-hover: rgba(255, 255, 255, 0.06);
  --homy-border: rgba(255, 255, 255, 0.11);
  --homy-text: #f4f5f7;
  --homy-muted: #b4bac6;
  --homy-muted-strong: #d7dbe2;
  --homy-accent: #ff6725;
  --homy-overlay-shadow: 0 18px 44px rgba(0, 0, 0, 0.28);
  background: var(--homy-bg) !important;
  color: var(--homy-muted) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .main-page-wrapper,
html[data-theme="dark"] body[data-homy-home="true"] main#main-content,
html[data-theme="dark"] body[data-homy-home="true"] .category-section-one,
html[data-theme="dark"] body[data-homy-home="true"] .block-feature-seven,
html[data-theme="dark"] body[data-homy-home="true"] .property-listing-three,
html[data-theme="dark"] body[data-homy-home="true"] .block-feature-eight,
html[data-theme="dark"] body[data-homy-home="true"] .feedback-section-four,
html[data-theme="dark"] body[data-homy-home="true"] .partner-section-two,
html[data-theme="dark"] body[data-homy-home="true"] .fancy-banner-seven {
  background: var(--homy-bg) !important;
  color: var(--homy-muted) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .property-listing-four,
html[data-theme="dark"] body[data-homy-home="true"] .bg-pink-three {
  background: #1a1d24 !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .title-one h1,
html[data-theme="dark"] body[data-homy-home="true"] .title-one h2,
html[data-theme="dark"] body[data-homy-home="true"] .title-one h3,
html[data-theme="dark"] body[data-homy-home="true"] .title-one h4,
html[data-theme="dark"] body[data-homy-home="true"] .category-section-one h4,
html[data-theme="dark"] body[data-homy-home="true"] .partner-section-two h6,
html[data-theme="dark"] body[data-homy-home="true"] .color-dark,
html[data-theme="dark"] body[data-homy-home="true"] .card-style-five h5,
html[data-theme="dark"] body[data-homy-home="true"] .card-style-three h3,
html[data-theme="dark"] body[data-homy-home="true"] .card-style-four h5,
html[data-theme="dark"] body[data-homy-home="true"] .counter-block-one .main-count,
html[data-theme="dark"] body[data-homy-home="true"] .feedback-block-four h6 {
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .title-one p,
html[data-theme="dark"] body[data-homy-home="true"] .card-style-five p,
html[data-theme="dark"] body[data-homy-home="true"] .card-style-four p,
html[data-theme="dark"] body[data-homy-home="true"] .block-feature-eight .bg-wrapper p,
html[data-theme="dark"] body[data-homy-home="true"] .feedback-block-four blockquote,
html[data-theme="dark"] body[data-homy-home="true"] .feedback-block-four span {
  color: var(--homy-muted) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header.theme-main-menu.fixed {
  background: rgba(21, 23, 28, 0.94) !important;
  border-bottom-color: var(--homy-border) !important;
  box-shadow: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__nav-link,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header.fixed .dawrni-homy-header__nav-link,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__login,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__text-button,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header.fixed .dawrni-homy-header__login,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header.fixed .dawrni-homy-header__text-button {
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__language,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__icon-button,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__mobile-tools button {
  border-color: var(--homy-border) !important;
  background: rgba(30, 32, 40, 0.84) !important;
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__language button {
  color: var(--homy-muted-strong) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__language button[aria-pressed="true"] {
  color: #ffffff !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__dropdown-menu,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__mobile-panel,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__drawer,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__drawer-top button {
  border-color: var(--homy-border) !important;
  background: var(--homy-panel) !important;
  color: var(--homy-text) !important;
  box-shadow: var(--homy-overlay-shadow) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__dropdown-menu a,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__mobile-panel a,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__mobile-group span,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__mobile-panel button,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__drawer-links a,
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-header__drawer-contact a {
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .search-wrapper-one .bg-wrapper,
html[data-theme="dark"] body[data-homy-home="true"] .search-wrapper-one .input-box-one,
html[data-theme="dark"] body[data-homy-home="true"] .search-wrapper-one .form-select {
  border-color: var(--homy-border) !important;
  background-color: var(--homy-panel) !important;
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .search-wrapper-one .label,
html[data-theme="dark"] body[data-homy-home="true"] .search-wrapper-one select,
html[data-theme="dark"] body[data-homy-home="true"] .search-wrapper-one option,
html[data-theme="dark"] body[data-homy-home="true"] .search-wrapper-one .keyword-input {
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .search-wrapper-one .keyword-input::placeholder {
  color: var(--homy-muted) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .search-wrapper-one .keyword-icon {
  color: var(--homy-muted) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .search-wrapper-one .label {
  color: var(--homy-muted) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .category-section-one .border-bottom {
  border-color: var(--homy-border) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .category-section-one li a,
html[data-theme="dark"] body[data-homy-home="true"] .card-style-three .bg-wrapper,
html[data-theme="dark"] body[data-homy-home="true"] .feedback-block-four,
html[data-theme="dark"] body[data-homy-home="true"] .partner-section-two .bg-wrapper,
html[data-theme="dark"] body[data-homy-home="true"] .partner-section-two .bg-white {
  border-color: var(--homy-border) !important;
  background: var(--homy-panel) !important;
  color: var(--homy-text) !important;
  box-shadow: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .category-section-one li a:hover,
html[data-theme="dark"] body[data-homy-home="true"] .card-style-five:hover {
  background: var(--homy-panel-hover) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .block-feature-eight .block-two .bg-wrapper {
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .block-feature-eight .counter-wrapper {
  border-top-color: var(--homy-border) !important;
  border-bottom-color: var(--homy-border) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .block-feature-eight .block-two {
  background: transparent !important;
  box-shadow: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .card-style-three {
  background: var(--homy-panel-soft) !important;
  border: 1px solid var(--homy-border) !important;
  box-shadow: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .card-style-three .bg-wrapper {
  background: rgba(255, 255, 255, 0.025) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .card-style-four {
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .card-style-four:hover {
  background: transparent !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .card-style-four .icon {
  border-color: var(--homy-accent) !important;
  background: rgba(255, 103, 37, 0.08) !important;
  color: var(--homy-accent) !important;
  box-shadow: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .card-style-four .icon::before {
  background: rgba(255, 103, 37, 0.13) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .card-style-four .icon img {
  filter: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .card-style-five {
  background: var(--homy-panel) !important;
  border-color: var(--homy-border) !important;
  box-shadow: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .card-style-five .icon {
  background: transparent !important;
  filter: none !important;
  opacity: 0.92;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-benefit-icon {
  border-color: var(--homy-border);
  background: rgba(255, 103, 37, 0.1) !important;
  color: var(--homy-accent);
  opacity: 1;
}
html[data-theme="dark"] body[data-homy-home="true"] .block-feature-seven .rating li {
  color: var(--homy-muted) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .block-feature-seven .rating li i {
  color: var(--homy-accent) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .block-feature-seven .rating .color-dark {
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-listing-card {
  background: var(--homy-panel) !important;
  border: 1px solid var(--homy-border) !important;
  box-shadow: none !important;
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-listing-card h4 {
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-listing-card p:not(.dawrni-homy-listing-price) {
  color: var(--homy-muted) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .dawrni-homy-listing-card .dawrni-homy-listing-price {
  color: var(--homy-accent) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .category-section-one svg {
  color: var(--homy-text) !important;
  filter: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .btn-eleven,
html[data-theme="dark"] body[data-homy-home="true"] .btn-twelve {
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .btn-eleven::before,
html[data-theme="dark"] body[data-homy-home="true"] .btn-twelve::before {
  background: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .list-style-one li {
  color: var(--homy-muted-strong) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .fancy-banner-six .bg-wrapper,
html[data-theme="dark"] body[data-homy-home="true"] .fancy-banner-seven .bg-wrapper {
  box-shadow: none !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .fancy-banner-six .bg-wrapper {
  background: #111817 !important;
  border: 1px solid rgba(255, 255, 255, 0.07) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .fancy-banner-six .location-pin .map-info,
html[data-theme="dark"] body[data-homy-home="true"] .fancy-banner-six .location-pin .map-info::before {
  background: var(--homy-panel) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .fancy-banner-six .location-pin .map-info .info h6 {
  color: var(--homy-text) !important;
}
html[data-theme="dark"] body[data-homy-home="true"] .fancy-banner-six .location-pin .map-info .info span {
  color: var(--homy-muted) !important;
}
`;

/** Keyword → HugeIcon mapping. First match (case-insensitive) wins. */
const ICON_RULES: Array<[RegExp, IconType]> = [
  // Home Repair / handyman
  [/repair|reparatur|handyman|plumb|electric|elektri|installateur|fix/i, Setting06Icon],
  [/paint|maler|streich/i, PaintBrush01Icon],
  // Cleaning
  [/clean|reinig|putz|wash|wäsche/i, CleaningBucketIcon],
  [/sanitiz|disinfect|hygien/i, HandSanitizerIcon],
  // Moving / transport / delivery
  [/mov(e|ing)|umzug|transport|delivery|liefer|logistik|cargo|truck/i, DeliveryTruck01Icon],
  [/package|paket|box/i, DeliveryBox01Icon],
  // Beauty / wellness / hair / spa
  [/hair|haar|coiffeur|friseur|barber/i, HairDryerIcon],
  [/beauty|wellness|spa|massage|nail|maniküre|kosmet|makeup|schönheit/i, MagicWand01Icon],
  // Tutoring / education
  [/tutor|nachhilfe|teach|lehre|coaching/i, BookOpen01Icon],
  [/educat|bildung|school|schule|kurs|class/i, Mortarboard01Icon],
  [/diploma|certifi|graduat/i, GraduationScrollIcon],
  // Photography / video
  [/photo|foto|video|film|camera|kamera/i, Camera01Icon],
  [/studio/i, CameraTripodIcon],
  // Catering / food / events
  [/cater|restaurant|food|essen|kitchen|küche|cook|koch|chef/i, ChefHatIcon],
  [/event|veranstalt|wedding|hochzeit|cake|backerei|bakery/i, BirthdayCakeIcon],
  // Tech / IT
  [/tech|it\b|i\.t|software|computer|laptop|developer|entwickl/i, LaptopIcon],
  [/code|coding|programm/i, CodeIcon],
  [/server|network|netz/i, ComputerIcon],
  // Home / real-estate-ish
  [/home|haus|house|property|immobilien/i, Home01Icon],
  [/apartment|wohnung|villa|building|gebäude|office|büro/i, Building02Icon],
  // Lighting / energy
  [/light|licht|lamp|energy|energie|bulb/i, BulbIcon],
  // Electric home
  [/smart\s*home|smarthome|appliance|gerät/i, ElectricHome01Icon],
];

function pickIcon(name: string | null | undefined): IconType {
  if (!name) return ServiceIcon;
  for (const [re, Icon] of ICON_RULES) {
    if (re.test(name)) return Icon;
  }
  return ServiceIcon;
}

/* ------------------------------------------------------------------ */
/* Homy index-3 header — home-only                                     */
/* ------------------------------------------------------------------ */
function HomeLanguageToggle({ locale }: { locale: string }) {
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

function HomyHeader({ locale }: { locale: string }) {
  const { theme, toggleTheme } = useTheme();
  const { user, signOut, accountType } = useAuth();
  const isCompany = accountType === 'company';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isDe = locale === 'de';
  const labels = {
    services: isDe ? 'Dienstleistungen' : 'Services',
    companies: isDe ? 'Unternehmen' : 'Companies',
    categories: isDe ? 'Kategorien' : 'Categories',
    login: isDe ? 'Anmelden' : 'Sign in',
    register: isDe ? 'Registrieren' : 'Sign up',
    dashboard: isDe ? 'Mein Bereich' : 'My Dashboard',
    myAccount: isDe ? 'Mein Konto' : 'My Account',
    logout: isDe ? 'Abmelden' : 'Sign out',
    business: isDe ? 'Für Unternehmen' : 'For businesses',
    about: isDe ? 'Über uns' : 'About us',
    contact: isDe ? 'Kontakt' : 'Contact',
    browseServices: isDe ? 'Dienstleistungen durchsuchen' : 'Browse services',
    openMenu: isDe ? 'Menü öffnen' : 'Open menu',
    closeMenu: isDe ? 'Menü schließen' : 'Close menu',
    toggleTheme: isDe ? 'Design wechseln' : 'Toggle theme',
  };

  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > 100);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const servicesLinks = [
    { href: `/${locale}/services`, label: labels.browseServices },
    { href: `/${locale}/companies`, label: labels.companies },
    { href: `/${locale}/categories`, label: labels.categories },
  ];

  const closeMenus = () => {
    setMobileOpen(false);
  };

  const openServicesDropdown = () => {
    if (servicesCloseTimer.current) clearTimeout(servicesCloseTimer.current);
    setServicesOpen(true);
  };

  const scheduleCloseServicesDropdown = () => {
    servicesCloseTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  const renderAuthActions = () => (
    user ? null : (
      <>
        <Link href={`/${locale}/auth/login`} className="dawrni-homy-header__login" onClick={closeMenus}>
          {labels.login}
        </Link>
        <Link href={`/${locale}/auth/register`} className="dawrni-homy-header__signup" onClick={closeMenus}>
          {labels.register}
        </Link>
      </>
    )
  );

  return (
    <>
      <header
        className={`dawrni-homy-header theme-main-menu menu-overlay menu-style-one sticky-menu ${isFixed ? 'fixed' : ''}`}
        data-home-header
      >
        <div className="dawrni-homy-header__inner inner-content gap-one">
          <div className="dawrni-homy-header__bar top-header position-relative">
            <Link href={`/${locale}`} className="dawrni-homy-header__brand" aria-label="Dawrni home">
              Dawrni
            </Link>

            <nav className="dawrni-homy-header__nav navbar navbar-expand-lg p0" aria-label="Home navigation">
              <div
                className="dawrni-homy-header__dropdown"
                onMouseEnter={openServicesDropdown}
                onMouseLeave={scheduleCloseServicesDropdown}
              >
                <Link href={`/${locale}/services`} className="dawrni-homy-header__nav-link dawrni-homy-header__dropdown-trigger">
                  {labels.services}
                  <i className={`bi bi-chevron-down${servicesOpen ? ' rotated' : ''}`} aria-hidden="true" />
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
                {labels.about}
              </Link>
              <Link href={`/${locale}/contact`} className="dawrni-homy-header__nav-link">
                {labels.contact}
              </Link>
            </nav>

            <div className="dawrni-homy-header__actions">
              <HomeLanguageToggle locale={locale} />
              <button
                type="button"
                onClick={toggleTheme}
                className="dawrni-homy-header__icon-button"
                aria-label={labels.toggleTheme}
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <div className="dawrni-homy-header__auth">{renderAuthActions()}</div>
              {isCompany ? (
                <Link href={`/${locale}/company/dashboard`} className="dawrni-homy-header__business">
                  <span>{labels.dashboard}</span>
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </Link>
              ) : user ? (
                <Link href={`/${locale}/dashboard`} className="dawrni-homy-header__business">
                  <span>{labels.myAccount}</span>
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </Link>
              ) : (
                <Link href={`/${locale}/company/auth/register`} className="dawrni-homy-header__business">
                  <span>{labels.business}</span>
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </Link>
              )}
            </div>

            <button
              type="button"
              className="dawrni-homy-header__mobile-toggle navbar-toggler"
              aria-label={mobileOpen ? labels.closeMenu : labels.openMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span />
            </button>
          </div>

          {mobileOpen && (
            <div className="dawrni-homy-header__mobile-panel">
              <div className="dawrni-homy-header__mobile-group">
                <span>{labels.services}</span>
                {servicesLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={closeMenus}>
                    {link.label}
                  </Link>
                ))}
              </div>
              {[
                { href: `/${locale}/about`, label: labels.about },
                { href: `/${locale}/contact`, label: labels.contact },
              ].map((link) => (
                <Link key={link.href} href={link.href} onClick={closeMenus}>
                  {link.label}
                </Link>
              ))}
              <div className="dawrni-homy-header__mobile-tools">
                <HomeLanguageToggle locale={locale} />
                <button type="button" onClick={toggleTheme} aria-label={labels.toggleTheme}>
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              </div>
              <div className="dawrni-homy-header__mobile-auth">{renderAuthActions()}</div>
              {isCompany ? (
                <Link href={`/${locale}/company/dashboard`} className="dawrni-homy-header__mobile-cta" onClick={closeMenus}>
                  {labels.dashboard}
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </Link>
              ) : user ? (
                <Link href={`/${locale}/dashboard`} className="dawrni-homy-header__mobile-cta" onClick={closeMenus}>
                  {labels.myAccount}
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </Link>
              ) : (
                <Link href={`/${locale}/company/auth/register`} className="dawrni-homy-header__mobile-cta" onClick={closeMenus}>
                  {labels.business}
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}
        </div>
      </header>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero Banner — slider + search                                       */
/* ------------------------------------------------------------------ */

// Dawrni operates in 5 countries: Germany, Austria, Switzerland, Belgium, Luxembourg.
// Each city belongs to exactly one country. Geolocation snaps to the nearest
// known city/country so we can pre-fill the search and forward the right
// `country`/`city`/`lat`/`lng` filters to the services API.
type CountryCode = 'DE' | 'AT' | 'CH' | 'BE' | 'LU';

interface CityCoord {
  key: string; // value sent as `city`; English spelling for stable URL
  lat: number;
  lng: number;
  country: CountryCode;
  countryName: string; // value sent as `country` (English; backend ILIKE matches)
}

const CITY_COORDS: CityCoord[] = [
  { key: 'Berlin',          lat: 52.5200, lng: 13.4050, country: 'DE', countryName: 'Germany' },
  { key: 'Munich',          lat: 48.1351, lng: 11.5820, country: 'DE', countryName: 'Germany' },
  { key: 'Hamburg',         lat: 53.5511, lng:  9.9937, country: 'DE', countryName: 'Germany' },
  { key: 'Cologne',         lat: 50.9375, lng:  6.9603, country: 'DE', countryName: 'Germany' },
  { key: 'Frankfurt',       lat: 50.1109, lng:  8.6821, country: 'DE', countryName: 'Germany' },
  { key: 'Vienna',          lat: 48.2082, lng: 16.3738, country: 'AT', countryName: 'Austria' },
  { key: 'Salzburg',        lat: 47.8095, lng: 13.0550, country: 'AT', countryName: 'Austria' },
  { key: 'Zurich',          lat: 47.3769, lng:  8.5417, country: 'CH', countryName: 'Switzerland' },
  { key: 'Geneva',          lat: 46.2044, lng:  6.1432, country: 'CH', countryName: 'Switzerland' },
  { key: 'Basel',           lat: 47.5596, lng:  7.5886, country: 'CH', countryName: 'Switzerland' },
  { key: 'Brussels',        lat: 50.8503, lng:  4.3517, country: 'BE', countryName: 'Belgium' },
  { key: 'Antwerp',         lat: 51.2194, lng:  4.4025, country: 'BE', countryName: 'Belgium' },
  { key: 'Luxembourg City', lat: 49.6116, lng:  6.1319, country: 'LU', countryName: 'Luxembourg' },
];

const COUNTRY_ORDER: CountryCode[] = ['DE', 'AT', 'CH', 'BE', 'LU'];

const COUNTRY_LABELS: Record<CountryCode, { en: string; de: string }> = {
  DE: { en: 'Germany',     de: 'Deutschland' },
  AT: { en: 'Austria',     de: 'Österreich' },
  CH: { en: 'Switzerland', de: 'Schweiz' },
  BE: { en: 'Belgium',     de: 'Belgien' },
  LU: { en: 'Luxembourg',  de: 'Luxemburg' },
};

const CITY_LABELS: Record<string, { en: string; de: string }> = {
  Berlin:            { en: 'Berlin',          de: 'Berlin' },
  Munich:            { en: 'Munich',          de: 'München' },
  Hamburg:           { en: 'Hamburg',         de: 'Hamburg' },
  Cologne:           { en: 'Cologne',         de: 'Köln' },
  Frankfurt:         { en: 'Frankfurt',       de: 'Frankfurt' },
  Vienna:            { en: 'Vienna',          de: 'Wien' },
  Salzburg:          { en: 'Salzburg',        de: 'Salzburg' },
  Zurich:            { en: 'Zurich',          de: 'Zürich' },
  Geneva:            { en: 'Geneva',          de: 'Genf' },
  Basel:             { en: 'Basel',           de: 'Basel' },
  Brussels:          { en: 'Brussels',        de: 'Brüssel' },
  Antwerp:           { en: 'Antwerp',         de: 'Antwerpen' },
  'Luxembourg City': { en: 'Luxembourg City', de: 'Luxemburg-Stadt' },
};

const NEAR_CITY_MAX_KM = 80; // if no dropdown city is closer than this, only country is set
const DEFAULT_RADIUS_KM = 25;
const GEO_STORAGE_KEY = 'dawrni:lastGeo';

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/** Returns the closest city + its country. Always finds *something* (no cap)
 *  so we can still pre-select a country even when the user is far from any
 *  dropdown city. The caller decides whether the city is "close enough" to use. */
function nearestCity(lat: number, lng: number): { city: CityCoord; km: number } | null {
  let best: { city: CityCoord; km: number } | null = null;
  for (const c of CITY_COORDS) {
    const km = haversineKm(lat, lng, c.lat, c.lng);
    if (!best || km < best.km) best = { city: c, km };
  }
  return best;
}

type GeoStatus = 'idle' | 'loading' | 'success' | 'denied' | 'unavailable';

function HeroBanner({ categories }: { categories: Category[] }) {
  const locale = useLocale();
  const isDe = locale === 'de';
  const lang: 'de' | 'en' = isDe ? 'de' : 'en';
  const [slide, setSlide] = useState(0);
  const [city, setCity] = useState('');
  const [country, setCountry] = useState<CountryCode | ''>('');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<GeoStatus>('idle');
  const [detectedCityKey, setDetectedCityKey] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % 3), 6000);
    return () => clearInterval(id);
  }, []);

  // Restore last-known geolocation so revisiting the page doesn't re-prompt.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(GEO_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        lat: number;
        lng: number;
        cityKey: string | null;
        country: CountryCode | null;
      };
      if (typeof parsed.lat !== 'number' || typeof parsed.lng !== 'number') return;
      setCoords({ lat: parsed.lat, lng: parsed.lng });
      setDetectedCityKey(parsed.cityKey ?? null);
      if (parsed.cityKey) setCity(parsed.cityKey);
      if (parsed.country) setCountry(parsed.country);
      setGeoStatus('success');
    } catch {
      // ignore corrupt cache
    }
  }, []);

  // Keep `country` in sync when the user picks a city manually.
  const onCityChange = (next: string) => {
    setCity(next);
    if (!next) return; // "All cities" — leave country untouched
    const match = CITY_COORDS.find((c) => c.key === next);
    if (match) setCountry(match.country);
  };

  const t = {
    headlineLead: isDe ? 'Finde den richtigen' : 'Find the right',
    headlineMain: isDe ? 'Profi für deinen Auftrag' : 'pro for the job',
    subtitle: isDe
      ? 'Verifizierte Dienstleister in Deutschland, Österreich, der Schweiz, Belgien und Luxemburg — chatten, buchen und bewerten in einer App.'
      : 'Verified service providers across Germany, Austria, Switzerland, Belgium and Luxembourg — chat, book and review in one app.',
    labelService: isDe ? 'Ich suche…' : 'I’m looking for…',
    labelCity: isDe ? 'Stadt' : 'City',
    labelKeyword: isDe ? 'Stichwort' : 'Keyword',
    placeholderKeyword: isDe ? 'z. B. Wohnungsreinigung' : 'e.g. apartment cleaning',
    anyCategory: isDe ? 'Alle Kategorien' : 'All categories',
    allCities: isDe ? 'Alle Städte' : 'All cities',
    cta: isDe ? 'Suchen' : 'Search',
    useMyLocation: isDe ? 'Standort verwenden' : 'Use my location',
    detecting: isDe ? 'Standort wird erkannt…' : 'Detecting your location…',
    denied: isDe ? 'Standortzugriff verweigert.' : 'Location access denied.',
    unavailable: isDe ? 'Standort nicht verfügbar.' : 'Location not available.',
    nearbyMatched: (cityName: string, countryName: string) =>
      isDe ? `Treffer in der Nähe von ${cityName}, ${countryName}` : `Showing results near ${cityName}, ${countryName}`,
    countryOnly: (countryName: string) =>
      isDe ? `Treffer in ${countryName} (sortiert nach Entfernung)` : `Showing results in ${countryName} (sorted by distance)`,
    nearbyNoCountry: isDe
      ? 'Dawrni ist derzeit nur in DE, AT, CH, BE und LU verfügbar.'
      : 'Dawrni currently operates in DE, AT, CH, BE and LU only.',
    clear: isDe ? 'Zurücksetzen' : 'Clear',
  };

  const requestGeo = () => {
    if (!('geolocation' in navigator)) {
      setGeoStatus('unavailable');
      return;
    }
    setGeoStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        const nearest = nearestCity(lat, lng);
        const within = nearest && nearest.km <= NEAR_CITY_MAX_KM ? nearest.city : null;
        // We always store country if we found ANY nearest city — even if it's far —
        // because the 5 supported countries are clustered in central Europe.
        // For users outside the operating zone (~>500 km from any city), drop the country too.
        const COUNTRY_DETECTION_MAX_KM = 500;
        const detectedCountry =
          nearest && nearest.km <= COUNTRY_DETECTION_MAX_KM ? nearest.city.country : null;
        setCoords({ lat, lng });
        setDetectedCityKey(within?.key ?? null);
        setCity(within?.key ?? '');
        setCountry(detectedCountry ?? '');
        setGeoStatus('success');
        try {
          window.localStorage.setItem(
            GEO_STORAGE_KEY,
            JSON.stringify({ lat, lng, cityKey: within?.key ?? null, country: detectedCountry }),
          );
        } catch {
          // localStorage may be disabled (private mode); ignore
        }
      },
      (err) => {
        setGeoStatus(err.code === err.PERMISSION_DENIED ? 'denied' : 'unavailable');
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 },
    );
  };

  const clearGeo = () => {
    setCoords(null);
    setDetectedCityKey(null);
    setCity('');
    setCountry('');
    setGeoStatus('idle');
    try {
      window.localStorage.removeItem(GEO_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const renderGeoStatus = () => {
    if (geoStatus === 'loading') return t.detecting;
    if (geoStatus === 'denied') return t.denied;
    if (geoStatus === 'unavailable') return t.unavailable;
    if (geoStatus === 'success') {
      if (detectedCityKey && country) {
        const cityLabel = CITY_LABELS[detectedCityKey]?.[lang] ?? detectedCityKey;
        const countryLabel = COUNTRY_LABELS[country][lang];
        return t.nearbyMatched(cityLabel, countryLabel);
      }
      if (country) return t.countryOnly(COUNTRY_LABELS[country][lang]);
      return t.nearbyNoCountry;
    }
    return null;
  };
  const geoStatusText = renderGeoStatus();
  const selectedCountryName = country ? COUNTRY_LABELS[country].en : '';
  return (
    <div className="hero-banner-three position-relative z-1 pt-130 lg-pt-100 pb-170 xl-pb-130 lg-pb-100">
      <div className="hero-slider-one m0" style={{ position: 'absolute', inset: 0 }}>
        {[
          '/assets/images/media/img_26.jpg',
          '/assets/images/media/img_27.jpg',
          '/assets/images/media/img_28.jpg',
        ].map((src, i) => (
          <div
            key={src}
            className="item m0"
            style={{
              position: 'absolute',
              inset: 0,
              opacity: slide === i ? 1 : 0,
              transition: 'opacity 1500ms ease',
            }}
          >
            <div className="hero-img" style={{ backgroundImage: `url(${src})`, height: '100%', width: '100%' }} />
          </div>
        ))}
      </div>
      <div className="container position-relative z-2">
        <div className="row">
          <div className="col-lg-10 m-auto">
            <h1 className="hero-heading text-center text-white font-garamond fw-500">
              <span><img src="/assets/images/shape/shape_34.svg" alt="" className="lazy-img" /> {t.headlineLead}</span> <br /> {t.headlineMain}
            </h1>
            <p className="fs-24 text-white text-center pt-35 md-pt-20 pb-55 lg-pb-40">
              {t.subtitle}
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-xxl-10 m-auto">
            <div className="search-wrapper-one layout-one position-relative">
              <div className="bg-wrapper">
                <form action={`/${locale}/services`}>
                  <div className="row gx-0 align-items-center">
                    <div className="col-xl-3 col-lg-4">
                      <div className="input-box-one border-left">
                        <div className="label">{t.labelService}</div>
                        <select className="form-select" name="category">
                          <option value="">{t.anyCategory}</option>
                          {categories.slice(0, 12).map((c) => (
                            <option key={c.id} value={c.slug}>{c.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-xl-3 col-lg-4">
                      <div className="input-box-one border-left">
                        <div
                          className="label"
                          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}
                        >
                          <span>{t.labelCity}</span>
                          <button
                            type="button"
                            onClick={requestGeo}
                            disabled={geoStatus === 'loading'}
                            style={{
                              background: 'transparent',
                              border: 0,
                              padding: 0,
                              fontSize: 12,
                              fontWeight: 500,
                              color: '#ff6725',
                              cursor: geoStatus === 'loading' ? 'wait' : 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 4,
                              lineHeight: 1,
                            }}
                            aria-label={t.useMyLocation}
                          >
                            <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                            <span>{t.useMyLocation}</span>
                          </button>
                        </div>
                        <select
                          className="form-select"
                          name="city"
                          value={city}
                          onChange={(e) => onCityChange(e.target.value)}
                        >
                          <option value="">{t.allCities}</option>
                          {COUNTRY_ORDER.map((cc) => (
                            <optgroup key={cc} label={COUNTRY_LABELS[cc][lang]}>
                              {CITY_COORDS.filter((c) => c.country === cc).map((c) => (
                                <option key={c.key} value={c.key}>
                                  {CITY_LABELS[c.key]?.[lang] ?? c.key}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                        {selectedCountryName ? (
                          <input type="hidden" name="country" value={selectedCountryName} />
                        ) : null}
                        {coords ? (
                          <>
                            <input type="hidden" name="lat" value={coords.lat} />
                            <input type="hidden" name="lng" value={coords.lng} />
                            <input type="hidden" name="radius" value={DEFAULT_RADIUS_KM} />
                          </>
                        ) : null}
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4">
                      <div className="input-box-one border-left border-lg-0">
                        <div className="label">{t.labelKeyword}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <i
                            className="bi bi-search keyword-icon"
                            aria-hidden="true"
                            style={{ fontSize: 15, flexShrink: 0, color: '#aaa', lineHeight: 1 }}
                          />
                          <input
                            type="text"
                            name="q"
                            className="keyword-input"
                            placeholder={t.placeholderKeyword}
                            style={{
                              flex: 1,
                              minWidth: 0,
                              background: 'transparent',
                              border: 0,
                              padding: 0,
                              fontSize: '1rem',
                              outline: 'none',
                              color: 'inherit',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-2">
                      <div className="input-box-one lg-mt-10">
                        <button type="submit" className="fw-500 text-uppercase tran3s search-btn">{t.cta}</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
              {geoStatusText ? (
                <div
                  role="status"
                  aria-live="polite"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 12,
                    marginTop: 14,
                    color: '#ffffff',
                    fontSize: 14,
                    fontWeight: 500,
                    textShadow: '0 1px 6px rgba(0,0,0,0.45)',
                  }}
                >
                  <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                  <span>{geoStatusText}</span>
                  {geoStatus === 'success' ? (
                    <button
                      type="button"
                      onClick={clearGeo}
                      style={{
                        background: 'transparent',
                        border: '1px solid rgba(255,255,255,0.45)',
                        borderRadius: 999,
                        padding: '2px 10px',
                        fontSize: 12,
                        color: '#ffffff',
                        cursor: 'pointer',
                      }}
                    >
                      {t.clear}
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <img src="/assets/images/shape/shape_35.svg" alt="" className="lazy-img shapes shape_01" />
      <img src="/assets/images/shape/shape_36.svg" alt="" className="lazy-img shapes shape_02" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Categories — pulled live from /api/v1/categories                    */
/* ------------------------------------------------------------------ */
function CategoryRow({ categories }: { categories: Category[] }) {
  const locale = useLocale();
  const isDe = locale === 'de';
  const heading = isDe ? 'Beliebte Kategorien.' : 'Popular Categories.';
  const seeAll = isDe ? 'Alle Kategorien ansehen' : 'See all categories';
  const items = categories.slice(0, 6);

  if (items.length === 0) return null;

  return (
    <div className="category-section-one mt-65">
      <div className="container container-large">
        <div className="position-relative border-bottom pb-65 xl-pb-40 z-1">
          <h4 className="mb-50 xl-mb-30 text-center text-md-start">{heading}</h4>
          <div className="wrapper">
            <ul className="d-flex flex-wrap justify-content-center justify-content-xxl-between style-none">
              {items.map((c) => {
                const Icon = pickIcon(c.name);
                return (
                  <li key={c.id}>
                    <a
                      href={`/${locale}/categories/${c.slug}`}
                      className="d-flex align-items-center fw-500 tran3s"
                    >
                      <Icon
                        size={26}
                        strokeWidth={1.6}
                        style={{ marginRight: 10, flexShrink: 0 }}
                      />
                      <span>{c.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="section-btn text-center sm-mt-40">
            <a href={`/${locale}/categories`} className="btn-eleven">
              <span>{seeAll}</span> <i className="bi bi-chevron-right"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Block features (3 cards, "How clients benefit")                     */
/* ------------------------------------------------------------------ */
function BlockFeatures() {
  const locale = useLocale();
  const isDe = locale === 'de';
  const heading = isDe ? (
    <>So profitieren <em>Kunden</em> von Dawrni<span className="star-shape"><img src="/assets/images/shape/shape_37.svg" alt="" className="lazy-img" /></span></>
  ) : (
    <>How clients get <em>benefited</em> by Dawrni<span className="star-shape"><img src="/assets/images/shape/shape_37.svg" alt="" className="lazy-img" /></span></>
  );
  const sub = isDe
    ? '„Innerhalb von Stunden den passenden Profi gefunden — unkompliziert und transparent.“'
    : '“Found the right pro within hours — simple, transparent and stress-free.”';
  const reviewsLabel = isDe ? '(18k Bewertungen)' : '(18k reviews)';
  const cards = isDe
    ? [
        { icon: AiSearchIcon, title: 'Profi finden', desc: 'Durchsuche tausende geprüfte Anbieter aus über 30 Kategorien — von Reinigung bis IT-Support.', cta: 'Dienstleistungen entdecken', href: `/${locale}/services` },
        { icon: Chatting01Icon, title: 'Direkt chatten', desc: 'Sende dem Anbieter eine Nachricht in Echtzeit, kläre Details und vereinbare einen Termin.', cta: 'Wie es funktioniert', href: `/${locale}/about` },
        { icon: Store04Icon, title: 'Unternehmen anmelden', desc: 'Du bist Dienstleister? Erstelle dein Profil, präsentiere deine Leistungen und gewinne neue Kunden.', cta: 'Jetzt registrieren', href: `/${locale}/company/auth/register` },
      ]
    : [
        { icon: AiSearchIcon, title: 'Find a pro', desc: 'Browse thousands of verified providers across 30+ categories — from cleaning to IT support.', cta: 'Browse services', href: `/${locale}/services` },
        { icon: Chatting01Icon, title: 'Chat instantly', desc: 'Message the provider in real time, agree on details and book a slot that fits your schedule.', cta: 'How it works', href: `/${locale}/about` },
        { icon: Store04Icon, title: 'List your business', desc: 'Are you a service provider? Create a profile, showcase your work and reach new clients.', cta: 'Get started', href: `/${locale}/company/auth/register` },
      ];
  return (
    <div className="block-feature-seven position-relative z-1 mt-120 xl-mt-100">
      <div className="container container-large">
        <div className="position-relative">
          <div className="text-center mb-30">
            <div className="title-one mb-30 lg-mb-20">
              <h2 className="font-garamond star-shape">{heading}</h2>
              <p className="fs-24 mt-xs">{sub}</p>
            </div>
            <ul className="rating style-none d-flex justify-content-center">
              <li><i className="fa-sharp fa-solid fa-star"></i></li>
              <li><i className="fa-sharp fa-solid fa-star"></i></li>
              <li><i className="fa-sharp fa-solid fa-star"></i></li>
              <li><i className="fa-sharp fa-solid fa-star"></i></li>
              <li><i className="fa-sharp fa-solid fa-star"></i></li>
              <li><span className="color-dark fw-500">4.7</span> {reviewsLabel}</li>
            </ul>
          </div>
          <div className="row justify-content-center gx-xxl-5">
            {cards.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.title} className="col-lg-4 col-md-6 mt-30 d-flex">
                  <div className="card-style-five text-center d-inline-flex flex-column align-items-center tran3s h-100 w-100">
                    <span className="dawrni-benefit-icon icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <h5 className="mt-35 mb-20">{c.title}</h5>
                    <p className="fs-22 mb-50">{c.desc}</p>
                    <a href={c.href} className="btn-twelve mt-auto">{c.cta}</a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Property Listing — 1 big + 2 stacked                                */
/* ------------------------------------------------------------------ */
function PropertyListing() {
  const locale = useLocale();
  const isDe = locale === 'de';
  const t = {
    headLead: isDe ? 'Empfohlene' : 'Featured',
    headEm: isDe ? 'Dienstleistungen' : 'Services',
    sub: isDe
      ? 'Beliebte Profis, die diese Woche besonders gefragt sind.'
      : 'Popular providers most-booked this week.',
    explore: isDe ? 'Alle ansehen' : 'Explore all',
    details: isDe ? 'Mehr erfahren' : 'Full details',
  };
  const featured = isDe
    ? {
        big: { tag: 'TOP-PROFI', name: 'Premium Reinigungsservice', city: 'Berlin · Mitte', price: 'ab 35 €/Std', rating: '4.9 (212)', jobs: '430+ Aufträge' },
        small1: { tag: 'NEU', name: 'Smart-Home Elektriker', city: 'Zürich' },
        small2: { tag: 'BELIEBT', name: 'Umzugshelfer 24/7', city: 'Brüssel' },
      }
    : {
        big: { tag: 'TOP PRO', name: 'Premium Cleaning Service', city: 'Berlin · Mitte', price: 'from €35/hr', rating: '4.9 (212)', jobs: '430+ jobs done' },
        small1: { tag: 'NEW', name: 'Smart-Home Electrician', city: 'Zurich' },
        small2: { tag: 'POPULAR', name: 'Moving helpers 24/7', city: 'Brussels' },
      };
  return (
    <div className="property-listing-three position-relative z-1 mt-170 xl-mt-140 lg-mt-120">
      <div className="container container-large">
        <div className="position-relative">
          <div className="title-one mb-60 lg-mb-40">
            <h2 className="font-garamond star-shape">
              {t.headLead} <em>{t.headEm}</em>
              <span className="star-shape"><img src="/assets/images/shape/shape_37.svg" alt="" className="lazy-img" /></span>
            </h2>
            <p className="fs-22 m0">{t.sub}</p>
          </div>
          <div className="row gx-xxl-5">
            <div className="col-lg-8 d-flex">
              <div
                className="listing-card-three w-100 h-100 position-relative z-1"
                style={{ backgroundImage: 'url(/assets/images/listing/img_12.jpg)' }}
              >
                <div className="w-100 h-100 d-flex flex-column">
                  <div className="tag fw-500 text-uppercase">{featured.big.tag}</div>
                  <div className="mt-100 mt-sm-auto wrapper d-flex flex-wrap justify-content-between align-items-center">
                    <div className="property-name h-100">
                      <h5 className="text-white mb-15">{featured.big.name}</h5>
                      <p className="m0 text-white">{featured.big.city}</p>
                    </div>
                    <div className="property-info h-100">
                      <ul className="style-none feature d-flex flex-wrap align-items-center justify-content-between pb-5">
                        <li className="d-flex align-items-center"><div className="fs-16">{featured.big.price}</div></li>
                        <li className="d-flex align-items-center"><div className="fs-16">★ {featured.big.rating}</div></li>
                        <li className="d-flex align-items-center"><div className="fs-16">{featured.big.jobs}</div></li>
                      </ul>
                      <div className="d-sm-flex justify-content-between align-items-center mt-10">
                        <ul className="style-none d-flex action-icons">
                          <li><a href="#"><i className="fa-light fa-heart"></i></a></li>
                          <li><a href="#"><i className="fa-light fa-bookmark"></i></a></li>
                          <li><a href="#"><i className="fa-light fa-circle-plus"></i></a></li>
                        </ul>
                        <a href={`/${locale}/services`} className="btn-ten xs-mt-20"><span>{t.details}</span> <i className="bi bi-arrow-up-right"></i></a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 d-flex">
              <div className="w-100 h-100">
                <div className="row h-100">
                  <div className="col-lg-12 col-md-6">
                    <div
                      className="listing-card-two w-100 position-relative z-1 md-mt-40"
                      style={{ backgroundImage: 'url(/assets/images/listing/img_10.jpg)' }}
                    >
                      <div className="w-100 h-100 d-flex flex-column">
                        <div className="tag fw-500 text-uppercase">{featured.small1.tag}</div>
                        <div className="mt-auto d-lg-flex justify-content-between align-items-center">
                          <div className="md-mb-20">
                            <h5 className="text-white">{featured.small1.name}</h5>
                            <p className="m0 text-white">{featured.small1.city}</p>
                          </div>
                          <a href={`/${locale}/services`} className="btn-four rounded-circle inverse stretched-link">
                            <i className="bi bi-arrow-up-right"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-12 col-md-6">
                    <div
                      className="listing-card-two w-100 position-relative z-1 mt-40"
                      style={{ backgroundImage: 'url(/assets/images/listing/img_11.jpg)' }}
                    >
                      <div className="w-100 h-100 d-flex flex-column">
                        <div className="tag fw-500 text-uppercase">{featured.small2.tag}</div>
                        <div className="mt-auto d-lg-flex justify-content-between align-items-center">
                          <div className="md-mb-20">
                            <h5 className="text-white">{featured.small2.name}</h5>
                            <p className="m0 text-white">{featured.small2.city}</p>
                          </div>
                          <a href={`/${locale}/services`} className="btn-four rounded-circle inverse stretched-link">
                            <i className="bi bi-arrow-up-right"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="section-btn text-center md-mt-60">
            <a href={`/${locale}/services`} className="btn-five md"><span>{t.explore}</span> <i className="bi bi-arrow-up-right"></i></a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* New Listings carousel                                               */
/* ------------------------------------------------------------------ */
function NewListings() {
  const locale = useLocale();
  const isDe = locale === 'de';
  const listings = isDe
    ? [
        { tag: 'NEU', image: '/assets/images/listing/img_13.jpg', title: 'Umzugshelfer',         address: 'Berlin · Kreuzberg',     price: 'ab 29 €/Std' },
        { tag: 'NEU', image: '/assets/images/listing/img_14.jpg', title: 'Hochzeitsfotografie', address: 'Wien · Innenstadt',       price: 'ab 690 €/Tag' },
        { tag: 'NEU', image: '/assets/images/listing/img_15.jpg', title: 'Mathe-Nachhilfe',     address: 'Zürich · Kreis 4',        price: 'ab 45 CHF/Std' },
        { tag: 'NEU', image: '/assets/images/listing/img_16.jpg', title: 'IT-Support vor Ort',  address: 'Brüssel · Schaerbeek',    price: 'ab 49 €/Std' },
        { tag: 'NEU', image: '/assets/images/listing/img_14.jpg', title: 'Catering & Event',    address: 'Luxemburg-Stadt',         price: 'auf Anfrage' },
      ]
    : [
        { tag: 'NEW', image: '/assets/images/listing/img_13.jpg', title: 'Moving helpers',      address: 'Berlin · Kreuzberg',  price: 'from €29/hr' },
        { tag: 'NEW', image: '/assets/images/listing/img_14.jpg', title: 'Wedding photography', address: 'Vienna · City',       price: 'from €690/day' },
        { tag: 'NEW', image: '/assets/images/listing/img_15.jpg', title: 'Maths tutoring',      address: 'Zurich · District 4', price: 'from CHF 45/hr' },
        { tag: 'NEW', image: '/assets/images/listing/img_16.jpg', title: 'On-site IT support',  address: 'Brussels · Schaerbeek', price: 'from €49/hr' },
        { tag: 'NEW', image: '/assets/images/listing/img_14.jpg', title: 'Catering & events',   address: 'Luxembourg City',     price: 'on request' },
      ];
  return (
    <div className="property-listing-four bg-pink-three position-relative z-1 overflow-hidden pt-120 xl-pt-80 pb-110 xl-pb-60 mt-170 xl-mt-140 lg-mt-120">
      <div className="container container-large">
        <div className="position-relative z-1">
          <div className="title-one mb-60 lg-mb-40">
            <h2 className="font-garamond">
              {isDe ? 'Neu auf' : 'New on'} <em>Dawrni</em>
              <span className="star-shape"><img src="/assets/images/shape/shape_37.svg" alt="" className="lazy-img" /></span>
            </h2>
            <p className="fs-22 m0">
              {isDe ? 'Frisch eingestellte Dienstleistungen aus deiner Region.' : 'Freshly listed services from providers near you.'}
            </p>
          </div>
          <div
            className="d-flex"
            style={{ overflowX: 'auto', scrollSnapType: 'x mandatory', gap: 20, paddingBottom: 8 }}
          >
            {listings.map((l, i) => (
              <a
                key={i}
                href={`/${locale}/services`}
                className="dawrni-homy-listing-card"
                style={{
                  scrollSnapAlign: 'start',
                  flex: '0 0 auto',
                  width: 280,
                  background: '#fff',
                  borderRadius: 12,
                  boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
                  textDecoration: 'none',
                  color: '#333',
                  overflow: 'hidden',
                }}
              >
                <img src={l.image} alt={l.title} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                <div style={{ padding: '16px 18px 20px' }}>
                  <h4 style={{ fontSize: '1.15rem', margin: '6px 0 4px' }}>{l.title}</h4>
                  <p style={{ fontSize: 14, color: '#777', margin: 0 }}>{l.address}</p>
                  <p className="dawrni-homy-listing-price" style={{ marginTop: 10, fontWeight: 600, color: '#FF6B2C' }}>{l.price}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* About / counters / 3 features                                       */
/* ------------------------------------------------------------------ */
function AboutCounters() {
  const locale = useLocale();
  const isDe = locale === 'de';
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  useEffect(() => {
    const targetA = 12;
    const targetB = 4.8;
    const duration = 2000;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setA(targetA * t);
      setB(targetB * t);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);
  const t = isDe
    ? {
        title: <>Entdecke <em>geprüfte</em> Profis in deiner Stadt<span className="star-shape"><img src="/assets/images/shape/shape_37.svg" alt="" className="lazy-img" /></span></>,
        quote: '„Wir verbinden zuverlässige Dienstleister mit Kunden in DE, AT, CH, BE und LU — verifiziert, transparent und schnell.“',
        statA: 'Aktive Anbieter',
        statB: 'Ø Bewertung',
        bullets: [
          'Verifizierte Unternehmen mit Bewertungen',
          'Echtzeit-Chat & sichere Kommunikation',
          '30+ Kategorien in DE, AT, CH, BE & LU',
        ],
        cardYears: 'Jahre Erfahrung im Marktplatz-Bereich',
        learn: 'Mehr erfahren',
        features: [
          { icon: 'icon_26.svg', title: 'Verifizierte Anbieter', desc: 'Jedes Unternehmen wird vor der Veröffentlichung manuell geprüft.' },
          { icon: 'icon_27.svg', title: 'Direkt & transparent', desc: 'Kommuniziere direkt mit dem Anbieter — ohne Mittelsmann oder versteckte Kosten.' },
          { icon: 'icon_28.svg', title: 'Schnell gebucht', desc: 'Anfrage senden, in Minuten antworten erhalten und Termin vereinbaren.' },
        ],
      }
    : {
        title: <>Discover <em>trusted</em> pros in your city<span className="star-shape"><img src="/assets/images/shape/shape_37.svg" alt="" className="lazy-img" /></span></>,
        quote: '“We connect reliable service providers with customers in Germany, Austria, Switzerland, Belgium and Luxembourg — verified, transparent and fast.”',
        statA: 'Active providers',
        statB: 'Avg. rating',
        bullets: [
          'Verified companies with real reviews',
          'Real-time chat & secure messaging',
          '30+ categories across DE, AT, CH, BE & LU',
        ],
        cardYears: 'Years of marketplace experience',
        learn: 'Learn more',
        features: [
          { icon: 'icon_26.svg', title: 'Verified providers', desc: 'Every business is manually reviewed before going live.' },
          { icon: 'icon_27.svg', title: 'Direct & transparent', desc: 'Talk to the provider directly — no middlemen, no hidden fees.' },
          { icon: 'icon_28.svg', title: 'Quick to book', desc: 'Send a request, get replies in minutes and lock in a slot.' },
        ],
      };
  return (
    <div className="block-feature-eight position-relative z-1 mt-170 xl-mt-140 lg-mt-120">
      <div className="container container-large">
        <div className="position-relative">
          <div className="row align-items-xl-end">
            <div className="col-xl-7 col-lg-6">
              <div className="pe-xl-5 me-xxl-3">
                <div className="title-one pe-xl-5">
                  <h2 className="font-garamond">{t.title}</h2>
                </div>
                <div className="row gx-xl-4 align-items-end">
                  <div className="col-7">
                    <div className="media-block position-relative z-1">
                      <img src="/assets/images/media/img_29.jpg" alt="" className="lazy-img main-img w-100" />
                      <img src="/assets/images/dummy/screen_03.jpg" alt="" className="lazy-img shapes screen_01" />
                      <img src="/assets/images/shape/shape_40.svg" alt="" className="lazy-img shapes shape_01" />
                    </div>
                  </div>
                  <div className="col-5">
                    <div className="media-block position-relative z-1">
                      <img src="/assets/images/media/img_30.jpg" alt="" className="lazy-img main-img w-100" />
                      <img src="/assets/images/dummy/screen_04.png" alt="" className="lazy-img shapes screen_02" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-5 col-lg-6">
              <div className="block-two ps-xxl-5 md-mt-100">
                <div className="bg-wrapper">
                  <p className="fs-24 fst-italic pe-xl-5">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="counter-wrapper pb-40 mt-45 lg-mt-20 mb-60 lg-mb-20">
                    <div className="row">
                      <div className="col-6">
                        <div className="counter-block-one mt-20">
                          <div className="main-count fw-500 color-dark"><span>{Math.round(a)}</span>k+</div>
                          <span>{t.statA}</span>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="counter-block-one mt-20">
                          <div className="main-count fw-500 color-dark"><span>{b.toFixed(1)}</span>★</div>
                          <span>{t.statB}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <ul className="list-style-one fs-22 color-dark style-none">
                    {t.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <div className="mt-70 lg-mt-50">
                    <a href={`/${locale}/about`} className="btn-five md"><span>{t.learn}</span> <i className="bi bi-arrow-up-right"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row gx-lg-5 align-items-center mt-120 lg-mt-50">
            <div className="col-lg-3">
              <div className="card-style-three border-20 mt-40">
                <div className="bg-wrapper text-center">
                  <h3>07+</h3>
                  <p>{t.cardYears}</p>
                </div>
              </div>
            </div>
            <div className="col-lg-9 ps-xl-5">
              <div className="row gx-xl-5">
                {t.features.map((f) => (
                  <div key={f.title} className="col-md-4">
                    <div className="card-style-four mt-40">
                      <div className="icon style-two rounded-circle d-flex align-items-center justify-content-center position-relative">
                        <img src={`/assets/images/icon/${f.icon}`} alt="" className="lazy-img" />
                      </div>
                      <h5 className="mt-35 mb-15">{f.title}</h5>
                      <p>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Fancy banner 6 — world map                                          */
/* ------------------------------------------------------------------ */
// map_01.svg is an equirectangular-ish world map (lng -180..180 → 0..100%,
// lat 90..-60 → 0..100%). Pins are placed at real lat/lng so the dots sit on
// each country. Tooltips appear on hover only (one at a time), so the tightly
// clustered Europe pins don't visually overlap in the default state.
const COUNTRY_PIN_DATA: Record<
  'DE' | 'AT' | 'CH' | 'BE' | 'LU',
  { lat: number; lng: number; code: string }
> = {
  DE: { lat: 51.16, lng: 10.45, code: 'de' },
  AT: { lat: 47.52, lng: 14.55, code: 'at' },
  CH: { lat: 46.82, lng:  8.23, code: 'ch' },
  BE: { lat: 50.50, lng:  4.47, code: 'be' },
  LU: { lat: 49.81, lng:  6.13, code: 'lu' },
};

function worldPinPos(lat: number, lng: number): { left: string; top: string } {
  return {
    left: `${((lng + 180) / 360) * 100}%`,
    top:  `${((90 - lat) / 150) * 100}%`,
  };
}

function WorldMap() {
  const locale = useLocale();
  const isDe = locale === 'de';
  const pins: { code: keyof typeof COUNTRY_PIN_DATA; country: string; city: string }[] = isDe
    ? [
        { code: 'DE', country: 'Deutschland', city: 'Berlin · München · Hamburg · Köln · Frankfurt' },
        { code: 'AT', country: 'Österreich',  city: 'Wien · Salzburg · Graz' },
        { code: 'CH', country: 'Schweiz',     city: 'Zürich · Genf · Basel' },
        { code: 'BE', country: 'Belgien',     city: 'Brüssel · Antwerpen' },
        { code: 'LU', country: 'Luxemburg',   city: 'Luxemburg-Stadt' },
      ]
    : [
        { code: 'DE', country: 'Germany',     city: 'Berlin · Munich · Hamburg · Cologne · Frankfurt' },
        { code: 'AT', country: 'Austria',     city: 'Vienna · Salzburg · Graz' },
        { code: 'CH', country: 'Switzerland', city: 'Zurich · Geneva · Basel' },
        { code: 'BE', country: 'Belgium',     city: 'Brussels · Antwerp' },
        { code: 'LU', country: 'Luxembourg',  city: 'Luxembourg City' },
      ];
  const lists = isDe
    ? [
        { title: 'Deutschland',  items: ['Berlin', 'München', 'Hamburg', 'Köln', 'Frankfurt'] },
        { title: 'Österreich',   items: ['Wien', 'Salzburg', 'Graz'] },
        { title: 'Schweiz',      items: ['Zürich', 'Genf', 'Basel', 'Bern'] },
        { title: 'Belgien',      items: ['Brüssel', 'Antwerpen', 'Gent'] },
      ]
    : [
        { title: 'Germany',     items: ['Berlin', 'Munich', 'Hamburg', 'Cologne', 'Frankfurt'] },
        { title: 'Austria',     items: ['Vienna', 'Salzburg', 'Graz'] },
        { title: 'Switzerland', items: ['Zurich', 'Geneva', 'Basel', 'Bern'] },
        { title: 'Belgium',     items: ['Brussels', 'Antwerp', 'Ghent'] },
      ];
  return (
    <div className="fancy-banner-six mt-160 xl-mt-140 lg-mt-100">
      <div className="container container-large">
        <div className="bg-wrapper position-relative z-1 pt-85 md-pt-50 pb-140 md-pb-100 ps-4 pe-4">
          <div className="row">
            <div className="col-xl-7 col-lg-8 m-auto">
              <div className="title-one text-center pe-xxl-2 ps-xxl-2">
                <h2 className="font-garamond text-white">
                  {isDe ? (
                    <>Wo du auch bist — Dawrni ist <em>in deiner <span>Nähe</span></em></>
                  ) : (
                    <>Wherever you are — Dawrni is <em>nearby<span> easily</span></em></>
                  )}
                  <span className="star-shape"><img src="/assets/images/shape/shape_37.svg" alt="" className="lazy-img" /></span>
                </h2>
              </div>
            </div>
          </div>
          <div className="map-wrapper position-relative me-auto ms-auto mt-100 xl-mt-50 mb-50">
            <img src="/assets/images/dummy/map_01.svg" alt="" className="lazy-img w-100" />
            {pins.map((p) => {
              const cd = COUNTRY_PIN_DATA[p.code];
              return (
                <div key={p.code} className="location-pin" style={worldPinPos(cd.lat, cd.lng)}>
                  <div className="dot-marker rounded-circle"></div>
                  <div className="map-info tran3s d-flex">
                    <img
                      src={`https://flagcdn.com/w80/${cd.code}.png`}
                      alt={`${p.country} flag`}
                      className="lazy-img flag"
                    />
                    <div className="info">
                      <h6>{p.country}</h6>
                      <span>{p.city}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="country-list d-flex flex-wrap">
            {lists.map((block) => (
              <div key={block.title} className="list-block">
                <div className="title">{block.title}</div>
                <ul className="style-none d-flex flex-wrap">
                  {block.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="text-slide-wrapper">
            <div className="marquee">
              <p>Berlin . Wien . Zürich . Brüssel . Luxemburg . München . Genf . Antwerpen .</p>
              <p>Berlin . Wien . Zürich . Brüssel . Luxemburg . München . Genf . Antwerpen .</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Feedback slider                                                     */
/* ------------------------------------------------------------------ */
function Feedback() {
  const locale = useLocale();
  const isDe = locale === 'de';
  const items = isDe
    ? [
        { img: '/assets/images/media/img_01.jpg', name: 'Lena Berger',  location: 'Berlin, Deutschland',  text: 'Über Dawrni habe ich innerhalb einer Stunde eine zuverlässige Reinigungsfirma gefunden. Super einfach und transparent.' },
        { img: '/assets/images/media/img_02.jpg', name: 'Markus Hofer', location: 'Wien, Österreich',     text: 'Als kleines Handwerksunternehmen erreiche ich jetzt regelmäßig neue Kunden — ohne hohe Marketingkosten.' },
        { img: '/assets/images/media/img_03.jpg', name: 'Noah Müller',  location: 'Zürich, Schweiz',      text: 'Endlich ein Marktplatz, der wirklich Anbieter aus der Schweiz zeigt — meine Anfragen wurden alle innerhalb von Stunden beantwortet.' },
        { img: '/assets/images/media/img_01.jpg', name: 'Camille Janssens', location: 'Brüssel, Belgien', text: 'Schnell, mehrsprachig und gut moderiert. Genau das, was wir in Belgien gebraucht haben.' },
        { img: '/assets/images/media/img_02.jpg', name: 'Sophie Weber', location: 'Luxemburg-Stadt',     text: 'Direkter Chat mit dem Anbieter, klare Preise und faire Bewertungen. Genau so soll ein Marktplatz funktionieren.' },
      ]
    : [
        { img: '/assets/images/media/img_01.jpg', name: 'Lena Berger',  location: 'Berlin, Germany',     text: 'Found a reliable cleaning company in under an hour through Dawrni. Super easy and transparent.' },
        { img: '/assets/images/media/img_02.jpg', name: 'Markus Hofer', location: 'Vienna, Austria',     text: 'As a small handyman business I now reach new clients every week — without huge marketing budgets.' },
        { img: '/assets/images/media/img_03.jpg', name: 'Noah Müller',  location: 'Zurich, Switzerland', text: 'Finally a marketplace that actually shows Swiss providers — every request I sent got a reply within hours.' },
        { img: '/assets/images/media/img_01.jpg', name: 'Camille Janssens', location: 'Brussels, Belgium', text: 'Fast, multilingual and well-moderated. Exactly what we needed in Belgium.' },
        { img: '/assets/images/media/img_02.jpg', name: 'Sophie Weber', location: 'Luxembourg City',     text: 'Direct chat with the provider, clear prices and honest reviews. This is exactly how a marketplace should work.' },
      ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % items.length), 4500);
    return () => clearInterval(id);
  }, [items.length]);
  return (
    <div className="feedback-section-four position-relative overflow-hidden z-1 pt-150 lg-pt-120 pb-110 lg-pb-80">
      <div className="container container-large">
        <div className="position-relative z-1">
          <div className="row">
            <div className="col-xl-6 col-lg-8">
              <div className="title-one pe-xxl-5 mb-75 xl-mb-50">
                <h2 className="font-garamond">
                  {isDe ? (
                    <>Vertrau nicht uns — vertrau <em>unseren Kunden</em></>
                  ) : (
                    <>Don&rsquo;t trust us — trust <em>our clients</em></>
                  )}
                </h2>
                <p className="fs-20 m0">
                  {isDe
                    ? 'Echte Stimmen von Kunden und Anbietern in der DACH-Region.'
                    : 'Real stories from clients and providers across the DACH region.'}
                </p>
              </div>
            </div>
          </div>
          <div className="feedback-slider-two" style={{ display: 'flex', overflow: 'hidden' }}>
            {items.map((it, i) => (
              <div
                key={it.name}
                className={`item ${idx === i ? 'slick-active' : ''}`}
                style={{
                  width: '100%',
                  flex: '0 0 100%',
                  transform: `translateX(-${idx * 100}%)`,
                  transition: 'transform 600ms ease',
                  opacity: idx === i ? 1 : 0.45,
                }}
              >
                <div className="feedback-block-four">
                  <div className="d-flex align-items-center">
                    <img src={it.img} alt="" className="rounded-circle avatar" />
                    <div className="ps-3">
                      <h6 className="fs-20 m0">{it.name}</h6>
                      <span className="fs-16">{it.location}</span>
                    </div>
                  </div>
                  <blockquote>&ldquo;{it.text}&rdquo;</blockquote>
                  <ul className="rating style-none d-flex">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <li key={k}><i className="fa-sharp fa-solid fa-star"></i></li>
                    ))}
                  </ul>
                  <img src="/assets/images/icon/icon_29.svg" alt="" className="icon" />
                </div>
              </div>
            ))}
          </div>
          <ul className="slider-arrows slick-arrow-two d-flex justify-content-center style-none md-mt-30">
            <li className="prev" onClick={() => setIdx((i) => (i - 1 + items.length) % items.length)} role="button">
              <i className="fa-solid fa-chevron-left"></i>
            </li>
            <li className="next" onClick={() => setIdx((i) => (i + 1) % items.length)} role="button">
              <i className="fa-solid fa-chevron-right"></i>
            </li>
          </ul>
          <div className="section-btn text-center md-mt-30">
            <a href={`/${locale}/services`} className="btn-eleven fst-italic">
              <span>{isDe ? 'Alle Bewertungen ansehen' : 'See all reviews'}</span>
            </a>
          </div>
        </div>
      </div>
      <img src="/assets/images/shape/shape_42.svg" alt="" className="lazy-img shapes shape_01" />
      <img src="/assets/images/shape/shape_43.svg" alt="" className="lazy-img shapes shape_02" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Partner logos slider                                                */
/* ------------------------------------------------------------------ */
function Partners() {
  const locale = useLocale();
  const isDe = locale === 'de';
  const logos = [
    '/assets/images/logo/p_logo_07.png',
    '/assets/images/logo/p_logo_08.png',
    '/assets/images/logo/p_logo_09.png',
    '/assets/images/logo/p_logo_10.png',
    '/assets/images/logo/p_logo_11.png',
    '/assets/images/logo/p_logo_12.png',
  ];
  const display = [...logos, ...logos];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % display.length), 3000);
    return () => clearInterval(id);
  }, [display.length]);
  return (
    <div className="partner-section-two mt-45" style={{ marginTop: 80 }}>
      <div className="container">
        <h6 className="text-center fs-20 mb-50 lg-mb-30">
          {isDe ? '500+ Unternehmen nutzen Dawrni' : '500+ businesses already on Dawrni'}
        </h6>
      </div>
      <div className="bg-wrapper bg-white">
        <div className="container">
          <div style={{ display: 'flex', overflow: 'hidden', width: '100%', position: 'relative' }}>
            <div style={{ display: 'flex', transition: 'transform 0.5s ease', transform: `translateX(-${idx * 165}px)` }}>
              {display.map((logo, i) => (
                <div key={i} style={{ minWidth: 160, margin: '0 5px', flexShrink: 0 }}>
                  <img src={logo} alt="Partner Logo" style={{ width: '100%', height: 'auto' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Fancy banner 7 — CTA                                                */
/* ------------------------------------------------------------------ */
function FancyBanner7() {
  const locale = useLocale();
  const isDe = locale === 'de';
  return (
    <div className="fancy-banner-seven mt-110 xl-mt-80 mb-130 xl-mb-100 lg-mb-80">
      <div className="container container-large">
        <div className="bg-wrapper position-relative z-1 pt-85 lg-pt-70 pb-100 xl-pb-80 lg-pb-70">
          <div className="row">
            <div className="col-xl-7 col-lg-8 col-md-10 m-auto text-center">
              <h2 className="font-garamond text-white">
                {isDe ? 'Finde noch heute den richtigen Profi' : 'Find the right pro today'}
              </h2>
              <p className="fs-24 text-white mt-30 mb-45 lg-mb-30">
                {isDe
                  ? 'Tausende geprüfte Anbieter in Deutschland, Österreich, der Schweiz, Belgien und Luxemburg — kostenlos anfragen.'
                  : 'Thousands of verified providers across Germany, Austria, Switzerland, Belgium and Luxembourg — request a quote for free.'}
              </p>
              <a href={`/${locale}/services`} className="btn-two">
                <span>{isDe ? 'Jetzt suchen' : 'Get started'}</span>
              </a>
            </div>
          </div>
          <img src="/assets/images/shape/shape_44.svg" alt="" className="lazy-img shapes shape_01" />
          <img src="/assets/images/shape/shape_45.svg" alt="" className="lazy-img shapes shape_02" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page wrapper — loads Homy CSS and hides the global navbar            */
/* ------------------------------------------------------------------ */

export default function HomyHomePage({ categories = [], locale }: { categories?: Category[]; locale: string }) {
  useEffect(() => {
    // Only add stylesheets that aren't already in the DOM.
    // During locale switches the old instance unmounts while the new one mounts;
    // if we removed + re-added the same stylesheets there'd be a flash of unstyled
    // content while the browser re-parses them. By keeping existing links intact,
    // the page stays styled the entire time.
    // HomyStyleGuard (layout-level) handles removal when navigating away.
    const existingHrefs = new Set(
      Array.from(document.querySelectorAll<HTMLLinkElement>('link[data-homy-stylesheet="true"]'))
        .map((l) => l.getAttribute('href')),
    );

    HOMY_STYLESHEETS.forEach((href) => {
      if (!existingHrefs.has(href)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.dataset.homyStylesheet = 'true';
        document.head.appendChild(link);
      }
    });

    let darkModeStyle = document.getElementById(HOMY_DARK_MODE_STYLE_ID) as HTMLStyleElement | null;
    if (!darkModeStyle) {
      darkModeStyle = document.createElement('style');
      darkModeStyle.id = HOMY_DARK_MODE_STYLE_ID;
    }
    document.head.appendChild(darkModeStyle);
    darkModeStyle.textContent = HOMY_DARK_MODE_CSS;
  }, []);

  return (
    <>
      <div className="main-page-wrapper">
        <HomyHeader locale={locale} />
        <HeroBanner categories={categories} />
        <CategoryRow categories={categories} />
        <BlockFeatures />
        <PropertyListing />
        <NewListings />
        <AboutCounters />
        <WorldMap />
        <Feedback />
        <FancyBanner7 />
      </div>
    </>
  );
}
