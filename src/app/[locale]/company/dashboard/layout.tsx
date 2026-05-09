'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Briefcase, Calendar, MessageCircle,
  User, CreditCard, LogOut, X, Menu,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/providers/AuthProvider';

const NAV_ITEMS: Array<{ href: string; icon: React.ComponentType<{ size?: number }>; tKey: string; exact?: boolean }> = [
  { href: '/company/dashboard', icon: LayoutDashboard, tKey: 'overview', exact: true },
  { href: '/company/dashboard/services', icon: Briefcase, tKey: 'services' },
  { href: '/company/dashboard/bookings', icon: Calendar, tKey: 'bookings' },
  { href: '/company/dashboard/chat', icon: MessageCircle, tKey: 'messages' },
  { href: '/company/dashboard/profile', icon: User, tKey: 'profile' },
  { href: '/company/dashboard/subscription', icon: CreditCard, tKey: 'subscription' },
];

function CompanySidebar({ mobileOpen, onClose }: { mobileOpen?: boolean; onClose?: () => void }) {
  const t = useTranslations('companyDashboard');
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname.endsWith(href) || pathname === href : pathname.includes(href);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-5 py-6 border-b" style={{ borderColor: 'var(--divider)' }}>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
          style={{ backgroundColor: 'var(--accent-orange)', color: 'white' }}
        >
          {(user?.user_metadata?.company_name ?? user?.email ?? 'C')[0].toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
            {user?.user_metadata?.company_name ?? user?.email?.split('@')[0] ?? 'Company'}
          </p>
          <p className="text-xs truncate" style={{ color: 'var(--accent-orange)' }}>Business</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="ml-auto" aria-label="Close sidebar" style={{ color: 'var(--text-secondary)' }}>
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {NAV_ITEMS.map(({ href, icon: Icon, tKey, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
              style={active
                ? { backgroundColor: 'var(--accent-orange-soft)', color: 'var(--accent-orange)', borderLeft: '3px solid var(--accent-orange)', paddingLeft: 9 }
                : { color: 'var(--text-secondary)' }}
            >
              <Icon size={18} />
              {t(tKey as Parameters<typeof t>[0])}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-4 border-t pt-3" style={{ borderColor: 'var(--divider)' }}>
        <button
          onClick={async () => {
            await signOut();
            router.replace('/');
          }}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
          style={{
            color: '#ef4444',
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.15)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.08)'; }}
        >
          <LogOut size={18} />
          {t('logout')}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className="hidden lg:flex flex-col w-60 shrink-0 h-screen sticky top-0 border-r"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--divider)' }}
      >
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }} onClick={onClose} />
          <aside className="relative w-72 h-full flex flex-col" style={{ backgroundColor: 'var(--bg-surface)' }}>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}

export default function CompanyDashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const { user, accountType, isLoading } = useAuth();

  // Role guard — keep client users out of the company dashboard.
  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace('/company/auth/login?redirect=/company/dashboard');
      return;
    }
    if (accountType === 'client') {
      router.replace('/dashboard');
    }
  }, [user, accountType, isLoading, router]);

  if (isLoading || !user || accountType === 'client') {
    return (
      <div className="flex min-h-screen items-center justify-center" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Loading…</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <CompanySidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-40 flex items-center gap-4 px-5 py-4 border-b" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--divider)' }}>
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Menu size={22} />
          </button>
          <Link href="/" className="text-lg font-bold" style={{ color: 'var(--accent-orange)' }}>Dawrni</Link>
        </header>
        <main className="flex-1 p-5">{children}</main>
      </div>
    </div>
  );
}
