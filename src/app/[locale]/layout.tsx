import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Inter, EB_Garamond } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { AuthProvider } from '@/providers/AuthProvider';
import { QueryProvider } from '@/providers/QueryProvider';
import { Toaster } from '@/components/ui/sonner';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { OfflineBanner } from '@/components/common/OfflineBanner';
import { CookieConsent } from '@/components/common/CookieConsent';
import { HomyStyleGuard } from '@/components/common/HomyStyleGuard';
import '../globals.css';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

const garamond = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-garamond',
  display: 'swap',
  style: ['normal', 'italic'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Dawrni — Dienstleistungen in deiner Nähe',
  description: 'Finde lokale Dienstleister und Unternehmen in deiner Region.',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();
  const cookieStore = await cookies();
  const themeCookie = cookieStore.get('dawrni-theme')?.value;
  const initialTheme = themeCookie === 'light' ? 'light' : 'dark';

  return (
    <html lang={locale} data-theme={initialTheme} data-scroll-behavior="smooth" className={`${inter.variable} ${garamond.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider initialTheme={initialTheme}>
          <NextIntlClientProvider messages={messages}>
            <AuthProvider>
              <QueryProvider>
                {/* Skip to main content — visible on focus for keyboard/screen-reader users */}
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium focus:text-white"
                  style={{ backgroundColor: 'var(--accent-orange)' } as React.CSSProperties}
                >
                  Skip to main content
                </a>
                <SiteChrome>
                  <Navbar locale={locale} />
                </SiteChrome>
                <main id="main-content">{children}</main>
                <SiteChrome>
                  <Footer locale={locale} />
                </SiteChrome>
                <Toaster />
                <OfflineBanner />
                <CookieConsent />
                <HomyStyleGuard />
              </QueryProvider>
            </AuthProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
