'use client';

import { usePathname } from 'next/navigation';

/**
 * Hides children (Navbar / Footer) on routes that have their own dashboard or
 * auth chrome. The locale prefix (/de, /en, or none) is normalised before
 * matching so that any locale matches.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '';
  // Strip the locale segment ("/de/foo" → "/foo", "/en" → "/").
  const stripped = pathname.replace(/^\/(de|en)(?=\/|$)/, '') || '/';

  const isDashboard = stripped.startsWith('/dashboard') || stripped.startsWith('/company/dashboard');
  const isAuth = stripped.startsWith('/auth') || stripped.startsWith('/company/auth');

  if (isDashboard || isAuth) return null;
  return <>{children}</>;
}
