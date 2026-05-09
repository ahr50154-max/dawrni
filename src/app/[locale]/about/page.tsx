import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import {
  IdeaIcon,
  Idea01Icon,
  AddTeamIcon,
  HeartCheckIcon,
  CompassIcon,
  Shield01Icon,
  CustomerSupportIcon,
} from 'hugeicons-react';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('staticPages');
  return {
    title: `${t('aboutTitle')} | Dawrni`,
    description: t('aboutMeta'),
    openGraph: { title: `${t('aboutTitle')} | Dawrni`, description: t('aboutMeta') },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('staticPages');

  const topics = [
    {
      icon: IdeaIcon,
      title: t('aboutCardMissionTitle'),
      desc: t('aboutCardMissionDesc'),
    },
    {
      icon: AddTeamIcon,
      title: t('aboutCardTeamTitle'),
      desc: t('aboutCardTeamDesc'),
    },
    {
      icon: HeartCheckIcon,
      title: t('aboutCardValuesTitle'),
      desc: t('aboutCardValuesDesc'),
    },
    {
      icon: CompassIcon,
      title: t('aboutCardHowTitle'),
      desc: t('aboutCardHowDesc'),
    },
    {
      icon: Shield01Icon,
      title: t('aboutCardSafetyTitle'),
      desc: t('aboutCardSafetyDesc'),
    },
    {
      icon: CustomerSupportIcon,
      title: t('aboutCardSupportTitle'),
      desc: t('aboutCardSupportDesc'),
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Main section — intro plus compact overview cards */}
      <section
        className="border-b px-4 py-8 md:py-10 lg:py-12"
        style={{ borderColor: 'var(--divider)' }}
        aria-labelledby="about-intro-heading"
      >
        <div className="mx-auto max-w-[1360px]">
          <div
            className="grid grid-cols-1 border-b lg:grid-cols-[0.82fr_1.18fr]"
            style={{ borderColor: 'var(--divider)' }}
          >
            {/* Left: Mission + Vision */}
            <div
              className="flex flex-col gap-0 lg:border-r lg:pr-12"
              style={{ borderColor: 'var(--divider)' }}
            >
              {/* Mission */}
              <div className="flex flex-col gap-3 pb-8 md:pb-10">
                <IdeaIcon
                  size={34}
                  style={{ color: 'var(--text-secondary)', strokeWidth: 1.5 }}
                />
                <h3
                  className="text-xl font-bold leading-snug md:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('aboutIntroMissionTitle')}
                </h3>
                <p
                  className="max-w-[560px] text-sm leading-relaxed md:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t('aboutIntroMissionDesc')}
                </p>
              </div>

              {/* Horizontal divider */}
              <div
                className="h-px"
                style={{ backgroundColor: 'var(--divider)' }}
              />

              {/* Vision */}
              <div className="flex flex-col gap-3 py-8 md:py-10 lg:pb-0">
                <Idea01Icon
                  size={34}
                  style={{ color: 'var(--text-secondary)', strokeWidth: 1.5 }}
                />
                <h3
                  className="text-xl font-bold leading-snug md:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('aboutIntroVisionTitle')}
                </h3>
                <p
                  className="max-w-[560px] text-sm leading-relaxed md:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t('aboutIntroVisionDesc')}
                </p>
              </div>
            </div>

            {/* Right: Headline + Description + CTA */}
            <div className="flex flex-col justify-center gap-5 border-t py-8 lg:border-t-0 lg:pb-10 lg:pl-14 lg:pt-0 xl:pl-16"
              style={{ borderColor: 'var(--divider)' }}
            >
              <div>
                <span
                  className="mb-4 inline-flex items-center gap-4 text-xs font-bold uppercase tracking-[0.22em]"
                  style={{ color: 'var(--accent-orange)' }}
                >
                  {t('aboutEyebrow')}
                  <span
                    className="hidden h-px w-16 sm:block"
                    style={{ backgroundColor: 'var(--accent-orange)' }}
                    aria-hidden="true"
                  />
                </span>
                <h1
                  id="about-intro-heading"
                  className="max-w-[780px] text-4xl font-bold leading-[1.08] md:text-5xl lg:text-[64px]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('aboutIntroHeading')}
                </h1>
              </div>

              <div className="flex flex-col gap-4">
                <p
                  className="max-w-[760px] text-base leading-relaxed md:text-lg"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t('aboutIntroBody')}
                </p>
                <p
                  className="max-w-[760px] text-sm leading-relaxed md:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t('aboutIntroBodyLong')}
                </p>
              </div>

              <Link
                href={`/${locale}/services`}
                className="inline-flex w-fit items-center gap-3 px-7 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-orange)]"
                style={{
                  backgroundColor: '#0F1F17',
                  color: 'white',
                }}
              >
                {t('aboutIntroCta')}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            className="pt-8 md:pt-10"
            style={{ borderColor: 'var(--divider)' }}
            aria-labelledby="about-topics-heading"
          >
            <div className="mb-4 flex max-w-[720px] flex-col gap-2">
              <h2
                id="about-topics-heading"
                className="text-xl font-bold leading-tight md:text-2xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {t('aboutTopicsHeading')}
              </h2>
              <p
                className="text-sm leading-relaxed md:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t('aboutTopicsSubheading')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
              {topics.map(({ icon: Icon, title, desc }) => (
                <article
                  key={title}
                  className="flex min-h-[142px] flex-col gap-2.5 rounded-lg border p-3 sm:min-h-[96px] sm:flex-row sm:gap-3 sm:p-3.5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--divider)',
                  }}
                >
                  <Icon
                    size={24}
                    className="mt-0.5 shrink-0"
                    style={{ color: 'var(--text-secondary)', strokeWidth: 1.5 }}
                  />
                  <div>
                    <h3
                      className="text-sm font-semibold leading-snug md:text-base"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {title}
                    </h3>
                    <p
                      className="mt-1.5 line-clamp-3 text-xs leading-relaxed md:text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story + Business CTA + Values panels */}
      <section className="px-4 py-12 md:py-16">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-5 lg:grid-cols-5">
          {/* Story panel — large, dark accent (left, spans 3 cols) */}
          <article
            id="mission"
            className="relative overflow-hidden rounded-3xl p-8 md:p-12 lg:col-span-3"
            style={{
              backgroundColor: '#1A2A22',
              border: '1px solid var(--divider)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full blur-3xl"
              style={{ backgroundColor: 'rgba(34, 197, 94, 0.18)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full blur-3xl"
              style={{ backgroundColor: 'var(--accent-orange-soft)' }}
            />
            <div className="relative grid h-full min-h-[320px] grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto]">
              <div className="flex flex-col justify-between gap-8 self-stretch">
                <div>
                  <span
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      color: '#9DE5B5',
                    }}
                  >
                    {t('aboutStoryEyebrow')}
                  </span>
                  <h2
                    className="mt-5 text-2xl font-bold leading-snug md:text-3xl"
                    style={{ color: '#F0F1F3' }}
                  >
                    {t('aboutStoryTitle')}
                  </h2>
                  <p
                    className="mt-4 max-w-xl text-sm leading-relaxed md:text-base"
                    style={{ color: 'rgba(240, 241, 243, 0.78)' }}
                  >
                    {t('aboutStoryText')}
                  </p>
                </div>
                <Link
                  href={`/${locale}/services`}
                  className="inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  style={{ backgroundColor: '#9DE5B5', color: '#0F1F17' }}
                >
                  {t('aboutStoryCta')}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/illustrations/about-story.svg"
                alt=""
                aria-hidden="true"
                className="hidden md:block w-[200px] lg:w-[230px] xl:w-[260px] h-auto justify-self-end select-none pointer-events-none"
                style={{
                  filter: 'drop-shadow(0 16px 40px rgba(157, 229, 181, 0.18))',
                }}
              />
            </div>
          </article>

          {/* Right column: stacked CTA + values (spans 2 cols) */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            {/* Business CTA — orange */}
            <article
              className="relative overflow-hidden rounded-3xl p-8"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-orange) 0%, var(--accent-orange-dark) 100%)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/illustrations/about-business.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 hidden w-[160px] select-none opacity-25 sm:block lg:w-[180px]"
              />
              <div className="relative">
                <h3 className="text-xl font-bold leading-snug text-white md:text-2xl">
                  {t('aboutCompaniesTitle')}
                </h3>
                <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-white/85">
                  {t('aboutCompaniesText')}
                </p>
                <Link
                  href={`/${locale}/company/auth/register`}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  style={{ color: 'var(--accent-orange-dark)' }}
                >
                  {t('aboutCompaniesCta')}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Values info panel */}
            <article
              id="values"
              className="relative overflow-hidden rounded-3xl p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--divider)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/illustrations/about-values.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -bottom-4 hidden w-[150px] select-none opacity-50 sm:block lg:w-[170px]"
                style={{
                  filter: 'drop-shadow(0 12px 28px rgba(245, 130, 32, 0.12))',
                }}
              />
              <div className="relative">
                <h3
                  className="text-xl font-bold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('aboutValuesTitle')}
                </h3>
                <p
                  className="mt-3 max-w-[28ch] text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t('aboutValuesText')}
                </p>
                <Link
                  href={`/${locale}/faq`}
                  className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-orange)]"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {t('aboutValuesCta')}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Help / support panel */}
      <section className="px-4 pb-20" aria-labelledby="about-help-heading">
        <div className="mx-auto max-w-[1360px]">
          <article
            className="relative overflow-hidden rounded-3xl p-8 md:p-12"
            style={{
              background:
                'linear-gradient(135deg, rgba(245, 130, 32, 0.14) 0%, rgba(245, 130, 32, 0.04) 60%, transparent 100%)',
              border: '1px solid var(--divider)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              <div>
                <h2
                  id="about-help-heading"
                  className="text-2xl font-bold leading-snug md:text-3xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('aboutHelpTitle')}
                </h2>
                <p
                  className="mt-4 max-w-md text-sm leading-relaxed md:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t('aboutHelpText')}
                </p>
                <Link
                  href={`/${locale}/contact`}
                  className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-orange)]"
                  style={{
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-primary)',
                  }}
                >
                  {t('aboutHelpCta')}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              {/* Support illustration */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative w-full max-w-md">
                  <Image
                    src="/illustrations/support.png"
                    alt=""
                    width={520}
                    height={520}
                    priority={false}
                    className="h-auto w-full select-none"
                  />
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Hidden anchor target for #team scroll */}
        <span id="team" className="sr-only" aria-hidden="true" />
      </section>
    </div>
  );
}
