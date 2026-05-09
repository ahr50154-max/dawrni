import { CheckCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { StatusBadgeProps, StatusVariant } from '@/types';

const STYLES: Record<StatusVariant, { bg: string; color: string }> = {
  active:    { bg: 'rgba(34,197,94,0.15)',    color: '#22C55E' },
  pending:   { bg: 'rgba(245,158,11,0.15)',   color: '#F59E0B' },
  hidden:    { bg: 'rgba(245,130,32,0.15)',   color: '#F58220' },
  cancelled: { bg: 'rgba(157,163,175,0.15)',  color: '#9DA3AF' },
  expired:   { bg: 'rgba(239,68,68,0.15)',    color: '#EF4444' },
  certified: { bg: 'rgba(34,197,94,0.15)',    color: '#22C55E' },
};

export function StatusBadge({ variant, label }: StatusBadgeProps) {
  const t = useTranslations('statusBadge');
  const { bg, color } = STYLES[variant];
  const text = label ?? t(variant as keyof typeof STYLES);

  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
      style={{ backgroundColor: bg, color }}
    >
      {variant === 'certified' && <CheckCircle size={11} />}
      {text}
    </span>
  );
}
