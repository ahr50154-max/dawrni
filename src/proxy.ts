import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { createServerClient } from '@supabase/ssr';

const locales = ['de', 'en'] as const;
const defaultLocale = 'de';

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localeDetection: true,
  localePrefix: 'as-needed',
});

const PROTECTED_PATTERNS = [
  /^\/(?:de|en)?\/dashboard/,
  /^\/(?:de|en)?\/company\/dashboard/,
];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PATTERNS.some((pattern) => pattern.test(pathname));

  if (isProtected) {
    const response = NextResponse.next();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options),
            );
          },
        },
      },
    );

    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      const isCompany = /\/company\/dashboard/.test(pathname);
      const locale = pathname.startsWith('/en') ? 'en' : defaultLocale;
      const loginPath = isCompany
        ? `/${locale}/company/auth/login`
        : `/${locale}/auth/login`;
      const redirectUrl = new URL(loginPath, request.url);
      redirectUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(redirectUrl);
    }

    return response;
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|assets/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|css|js|woff|woff2|ttf|eot|otf|ico)$).*)',
  ],
};
