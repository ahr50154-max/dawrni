import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

interface CategoryChipProps {
  id: string;
  name: string;
  slug: string;
  icon_url: string | null;
  size?: 'sm' | 'lg';
}

const SIZE = { sm: 64, lg: 96 } as const;

export function CategoryChip({ id, name, slug, icon_url, size = 'sm' }: CategoryChipProps) {
  const t = useTranslations('categoryChip');
  const px = SIZE[size];

  return (
    <Link
      href={`/categories/${slug}`}
      className="flex flex-col items-center gap-2 group"
      aria-label={t('viewCategory')}
    >
      <div
        className="rounded-2xl overflow-hidden flex items-center justify-center transition-transform group-hover:scale-105"
        style={{
          width: px,
          height: px,
          backgroundColor: 'var(--bg-surface-alt)',
        }}
      >
        {icon_url ? (
          <Image
            src={icon_url}
            alt={name}
            width={px}
            height={px}
            className="object-cover w-full h-full"
          />
        ) : (
          <span
            className={cn('font-bold', size === 'sm' ? 'text-xl' : 'text-3xl')}
            style={{ color: 'var(--accent-orange)' }}
          >
            {name[0]}
          </span>
        )}
      </div>
      <span
        className={cn('font-medium text-center', size === 'sm' ? 'text-xs' : 'text-sm')}
        style={{ color: 'var(--text-primary)' }}
      >
        {name}
      </span>
    </Link>
  );
}
