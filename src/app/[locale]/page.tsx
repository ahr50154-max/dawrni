import type { Metadata } from 'next';
import HomyHomePage from '@/components/sections/homy3/HomyHomePage';
import { getCategories } from '@/lib/api/analytics.api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Dawrni — Find trusted local service providers in DE · AT · CH · BE · LU',
  description:
    'Dawrni connects you with verified service providers in Germany, Austria, Switzerland, Belgium and Luxembourg. Listings appear based on the country chosen by the provider. Browse 30+ categories, chat in real time and book in minutes.',
  openGraph: {
    title: 'Dawrni — Find trusted local service providers in DE · AT · CH · BE · LU',
    description:
      'Verified providers across Germany, Austria, Switzerland, Belgium and Luxembourg. Browse, chat and book — all in one place.',
    type: 'website',
  },
};

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const categories = await getCategories(locale);
  return <HomyHomePage categories={categories} locale={locale} />;
}
