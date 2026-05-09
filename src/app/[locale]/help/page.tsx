import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import {
  ArrowRight,
  Compass,
  Users,
  Building2,
  UserCog,
  ShieldCheck,
  CalendarCheck,
  CreditCard,
  MessageCircle,
  AlertTriangle,
  Wrench,
  Clock,
} from 'lucide-react';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('staticPages');
  return {
    title: `${t('helpTitle')} | Dawrni`,
    description: t('helpMeta'),
    openGraph: { title: `${t('helpTitle')} | Dawrni`, description: t('helpMeta') },
  };
}

export const revalidate = 86400;

export default async function HelpPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('staticPages');

  // Numbered guide sections (privacy-page DocSection style)
  const sections = [
    {
      id: 'getting-started',
      icon: Compass,
      title: t('helpGettingStartedTitle'),
      content: (
        <div className="flex flex-col gap-4">
          <p className="leading-relaxed">{t('helpGettingStartedIntro')}</p>
          <ol className="flex flex-col gap-3">
            {[
              t('helpGettingStarted1'),
              t('helpGettingStarted2'),
              t('helpGettingStarted3'),
            ].map((step, i) => (
              <NumberedItem key={i} index={i + 1} text={step} />
            ))}
          </ol>
        </div>
      ),
    },
    {
      id: 'clients',
      icon: Users,
      title: t('helpClientsTitle'),
      content: (
        <div className="flex flex-col gap-5">
          <SubSection title={t('helpClientsBookingTitle')} text={t('helpClientsBookingText')} />
          <SubSection title={t('helpClientsPaymentTitle')} text={t('helpClientsPaymentText')} />
          <SubSection title={t('helpClientsReviewsTitle')} text={t('helpClientsReviewsText')} />
        </div>
      ),
    },
    {
      id: 'companies',
      icon: Building2,
      title: t('helpCompaniesTitle'),
      content: (
        <ol className="flex flex-col gap-3">
          {[
            t('helpCompanies1'),
            t('helpCompanies2'),
            t('helpCompanies3'),
            t('helpCompanies4'),
          ].map((step, i) => (
            <NumberedItem key={i} index={i + 1} text={step} />
          ))}
        </ol>
      ),
    },
    {
      id: 'account',
      icon: UserCog,
      title: t('helpAccountTitle'),
      content: (
        <div className="flex flex-col gap-4">
          <p className="leading-relaxed">{t('helpAccountText')}</p>
          <ul className="flex flex-col gap-3">
            {[
              t('helpAccount1'),
              t('helpAccount2'),
              t('helpAccount3'),
              t('helpAccount4'),
            ].map((item, i) => (
              <BulletItem key={i} text={item} />
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'bookings',
      icon: CalendarCheck,
      title: t('helpBookingsTitle'),
      content: (
        <div className="flex flex-col gap-4">
          <p className="leading-relaxed">{t('helpBookingsText')}</p>
          <ul className="flex flex-col gap-3">
            {[t('helpBookings1'), t('helpBookings2'), t('helpBookings3')].map((item, i) => (
              <BulletItem key={i} text={item} />
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'messaging',
      icon: MessageCircle,
      title: t('helpMessagingTitle'),
      content: <p className="leading-relaxed">{t('helpMessagingText')}</p>,
    },
    {
      id: 'safety',
      icon: ShieldCheck,
      title: t('helpSafetyTitle'),
      content: (
        <div className="flex flex-col gap-4">
          <p className="leading-relaxed">{t('helpSafetyText')}</p>
          <ul className="flex flex-col gap-3">
            {[t('helpSafety1'), t('helpSafety2'), t('helpSafety3')].map((item, i) => (
              <BulletItem key={i} text={item} />
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'troubleshooting',
      icon: Wrench,
      title: t('helpTroubleshootingTitle'),
      content: (
        <div className="flex flex-col gap-5">
          <SubSection
            icon={AlertTriangle}
            title={t('helpTroubleshootingLoginTitle')}
            text={t('helpTroubleshootingLoginText')}
          />
          <SubSection
            icon={CalendarCheck}
            title={t('helpTroubleshootingBookingTitle')}
            text={t('helpTroubleshootingBookingText')}
          />
          <SubSection
            icon={CreditCard}
            title={t('helpTroubleshootingPaymentsTitle')}
            text={t('helpTroubleshootingPaymentsText')}
          />
        </div>
      ),
    },
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh' }}>
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="flex gap-0 items-start">

          {/* Left sidebar — categorical icon nav */}
          <aside
            className="hidden lg:flex flex-col w-56 xl:w-64 shrink-0 sticky top-6 py-10 pr-4"
            style={{ borderRight: '1px solid var(--divider)' }}
          >
            <p
              className="text-[10px] font-black uppercase tracking-[0.16em] mb-5 px-1"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('helpSidebarLabel')}
            </p>

            <nav aria-label={t('helpSidebarLabel')}>
              <ul className="flex flex-col gap-1.5">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="nav-item group flex items-center gap-3 px-2 py-2 rounded-xl text-[12.5px] transition-all"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          border: '1px solid var(--divider)',
                        }}
                      >
                        <s.icon size={14} style={{ color: 'var(--accent-orange)' }} />
                      </span>
                      <span className="font-medium leading-snug">{s.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main column */}
          <main className="flex-1 min-w-0 py-10 px-0 sm:px-6 xl:px-10">

            {/* Breadcrumb */}
            <div
              className="flex items-center gap-1.5 text-[12px] mb-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span style={{ opacity: 0.7 }}>{t('helpBreadcrumbHome')}</span>
              <span style={{ opacity: 0.3 }}>/</span>
              <span style={{ color: 'var(--text-primary)' }}>
                {t('helpBreadcrumbCurrent')}
              </span>
            </div>

            {/* Heading row for the documented section */}
            <header className="mb-10 pb-8" style={{ borderBottom: '1px solid var(--divider)' }}>
              <h1
                className="text-[2.25rem] sm:text-[2.5rem] font-bold leading-[1.1] tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {t('helpTitle')}
              </h1>
              <p
                className="mt-3 text-[13px] leading-relaxed max-w-xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t('helpMeta')}
              </p>
              <div
                className="mt-5 flex items-center gap-2 text-[11.5px]"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Clock size={12} style={{ opacity: 0.6 }} />
                <span style={{ opacity: 0.85 }}>{t('helpEffective')}</span>
              </div>
            </header>

            {/* Numbered DocSections */}
            <div className="flex flex-col">
              {sections.map((s, i) => (
                <DocSection
                  key={s.id}
                  id={s.id}
                  index={i + 1}
                  icon={s.icon}
                  title={s.title}
                  isLast={i === sections.length - 1}
                >
                  {s.content}
                </DocSection>
              ))}
            </div>

            {/* About-style help CTA panel */}
            <article
              className="relative overflow-hidden rounded-3xl p-8 md:p-10 mt-12"
              style={{
                background:
                  'linear-gradient(135deg, rgba(245, 130, 32, 0.14) 0%, rgba(245, 130, 32, 0.04) 60%, transparent 100%)',
                border: '1px solid var(--divider)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="grid grid-cols-1 items-center gap-8 md:gap-10 md:grid-cols-[1fr_auto]">
                <div className="flex flex-col items-start gap-5">
                  <h2
                    className="text-2xl font-bold leading-snug md:text-3xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {t('helpContactTitle')}
                  </h2>
                  <p
                    className="max-w-xl text-sm leading-relaxed md:text-base"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {t('helpContactText')}
                  </p>
                  <Link
                    href={`/${locale}/contact`}
                    className="inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-orange)]"
                    style={{ backgroundColor: 'var(--text-primary)', color: 'var(--bg-primary)' }}
                  >
                    {t('helpContactCta')}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/illustrations/help-questions.svg"
                  alt=""
                  aria-hidden="true"
                  className="hidden md:block w-[150px] lg:w-[180px] xl:w-[210px] h-auto justify-self-end select-none pointer-events-none"
                  style={{
                    filter: 'drop-shadow(0 12px 32px rgba(245,130,32,0.12))',
                  }}
                />
              </div>
            </article>

            {/* Footer row */}
            <div
              className="mt-8 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              style={{ borderTop: '1px solid var(--divider)' }}
            >
              <p className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                {t('helpEffective')}
              </p>
              <a
                href="#"
                className="text-[12.5px] font-semibold transition-opacity hover:opacity-75"
                style={{ color: 'var(--accent-orange)' }}
              >
                ↑ Back to top
              </a>
            </div>
          </main>

          {/* Right TOC — privacy-style timeline */}
          <aside
            className="hidden xl:block w-48 shrink-0 sticky top-6 py-10 pl-6"
            style={{ borderLeft: '1px solid var(--divider)' }}
          >
            <p
              className="text-[10px] font-black uppercase tracking-[0.16em] mb-5"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('helpTocLabel')}
            </p>
            <nav aria-label={t('helpTocLabel')}>
              <div className="relative">
                <div
                  className="absolute left-[5px] top-2 bottom-2 w-px"
                  style={{ backgroundColor: 'var(--divider)' }}
                  aria-hidden="true"
                />
                <ol className="flex flex-col">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="toc-item group flex items-start gap-3 py-[5px] text-[11.5px] leading-snug transition-all"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span
                          className="toc-dot relative z-10 mt-[5px] w-[10px] h-[10px] rounded-full shrink-0 transition-all"
                          style={{
                            backgroundColor: 'var(--bg-primary)',
                            border: '2px solid var(--divider)',
                          }}
                          aria-hidden="true"
                        />
                        <span className="leading-snug group-hover:text-[var(--text-primary)] transition-colors">
                          {s.title}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          </aside>
        </div>
      </div>

      <style>{`
        html { scroll-behavior: smooth; }

        .nav-item:hover {
          background-color: rgba(245, 130, 32, 0.07);
          color: var(--text-primary);
        }
        .nav-item:hover > span:first-child {
          background-color: var(--accent-orange-soft);
          border-color: rgba(245,130,32,0.3);
        }

        .toc-item:hover .toc-dot {
          background-color: var(--accent-orange) !important;
          border-color: var(--accent-orange) !important;
          box-shadow: 0 0 0 3px rgba(245,130,32,0.18);
        }

        @supports (animation-timeline: view()) {
          .doc-section {
            animation: docSectionReveal linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 22%;
          }
        }
        @keyframes docSectionReveal {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </div>
  );
}

/* ── Numbered DocSection (privacy-style) ── */
function DocSection({
  id,
  index,
  icon: Icon,
  title,
  children,
  isLast,
}: {
  id: string;
  index: number;
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  isLast: boolean;
}) {
  return (
    <section
      id={id}
      className="doc-section scroll-mt-20 py-8"
      style={!isLast ? { borderBottom: '1px solid var(--divider)' } : undefined}
    >
      <div className="flex items-center gap-3 mb-4">
        <h2
          className="text-[1.2rem] font-black leading-tight flex items-center gap-2"
          style={{ color: 'var(--text-primary)' }}
        >
          <span
            style={{ color: 'var(--accent-orange)', fontWeight: 900, lineHeight: 1 }}
            aria-hidden="true"
          >
            #
          </span>
          <span
            className="text-[11px] font-black tabular-nums mr-0.5"
            style={{ color: 'var(--accent-orange)', opacity: 0.55 }}
          >
            {String(index).padStart(2, '0')}.
          </span>
          {title}
        </h2>

        <span
          className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
          style={{
            backgroundColor: 'var(--accent-orange-soft)',
            border: '1px solid rgba(245,130,32,0.18)',
          }}
        >
          <Icon size={12} style={{ color: 'var(--accent-orange)' }} />
        </span>
      </div>

      <div
        className="text-[13.5px] leading-relaxed ml-8"
        style={{ color: 'var(--text-secondary)' }}
      >
        {children}
      </div>
    </section>
  );
}

/* ── Sub-section with optional icon ── */
function SubSection({
  title,
  text,
  icon: Icon,
}: {
  title: string;
  text: string;
  icon?: React.ElementType;
}) {
  return (
    <div
      className="flex flex-col gap-1.5 pl-4"
      style={{ borderLeft: '2px solid rgba(245,130,32,0.3)' }}
    >
      <h3 className="text-[13px] font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
        {Icon ? (
          <Icon size={13} style={{ color: 'var(--accent-orange)' }} />
        ) : null}
        {title}
      </h3>
      <p className="leading-relaxed">{text}</p>
    </div>
  );
}

/* ── Numbered list item (steps) ── */
function NumberedItem({ index, text }: { index: number; text: string }) {
  return (
    <li className="flex gap-3 items-start">
      <span
        className="mt-[1px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10.5px] font-black tabular-nums"
        style={{
          backgroundColor: 'var(--accent-orange-soft)',
          color: 'var(--accent-orange)',
          border: '1px solid rgba(245,130,32,0.25)',
        }}
        aria-hidden="true"
      >
        {index}
      </span>
      <span>{text}</span>
    </li>
  );
}

/* ── Bullet item ── */
function BulletItem({ text }: { text: string }) {
  return (
    <li className="flex gap-2.5 items-start">
      <span
        className="mt-[5px] w-[6px] h-[6px] rounded-full shrink-0"
        style={{ backgroundColor: 'var(--accent-orange)', opacity: 0.8 }}
        aria-hidden="true"
      />
      <span>{text}</span>
    </li>
  );
}
