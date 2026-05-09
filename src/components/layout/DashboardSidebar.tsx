'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Calendar, Heart, MessageCircle,
  Bell, User, LogOut, X,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/providers/AuthProvider';

interface DashboardSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

const NAV_ITEMS: Array<{ href: string; icon: React.ComponentType<{ size?: number }>; tKey: string; exact?: boolean }> = [
  { href: '/dashboard', icon: LayoutDashboard, tKey: 'overview', exact: true },
  { href: '/dashboard/bookings', icon: Calendar, tKey: 'bookings' },
  { href: '/dashboard/favorites', icon: Heart, tKey: 'savedServices' },
  { href: '/dashboard/chat', icon: MessageCircle, tKey: 'messages' },
  { href: '/dashboard/notifications', icon: Bell, tKey: 'notifications' },
  { href: '/dashboard/profile', icon: User, tKey: 'profile' },
];

export function DashboardSidebar({ mobileOpen, onClose }: DashboardSidebarProps) {
  const t = useTranslations('dashboard');
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut, accountType } = useAuth();
  const roleLabel = accountType === 'company' ? 'Business' : 'Client';

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname.endsWith(href) || pathname === href
    : pathname.includes(href);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* User avatar + name */}
      <div className="flex items-center gap-3 px-5 py-6 border-b" style={{ borderColor: 'var(--divider)' }}>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
          style={{ backgroundColor: 'var(--accent-orange)', color: 'white' }}
        >
          {(user?.user_metadata?.full_name ?? user?.email ?? 'U')[0].toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
            {user?.user_metadata?.full_name ?? user?.email?.split('@')[0] ?? 'User'}
          </p>
          <p
            className="text-xs truncate"
            style={{ color: accountType === 'company' ? 'var(--accent-orange)' : 'var(--text-secondary)' }}
          >
            {roleLabel}
          </p>
        </div>
        {onClose && (
          <button onClick={onClose} className="ml-auto" aria-label="Close sidebar" style={{ color: 'var(--text-secondary)' }}>
            <X size={18} />
          </button>
        )}
      </div>

      {/* Nav items */}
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

      {/* Logout */}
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
      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex flex-col w-60 shrink-0 h-screen sticky top-0 border-r"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--divider)' }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }} onClick={onClose} />
          <aside
            className="relative w-72 h-full flex flex-col"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
