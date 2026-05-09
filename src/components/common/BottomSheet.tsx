'use client';

import { useTranslations } from 'next-intl';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from '@/components/ui/drawer';
import { X } from 'lucide-react';
import type { BottomSheetProps } from '@/types';

export function BottomSheet({ isOpen, onClose, title, children }: BottomSheetProps) {
  const t = useTranslations('bottomSheet');

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent
        className="rounded-t-2xl border-0"
        style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
      >
        <DrawerHeader className="flex items-center justify-between pb-2">
          {title ? (
            <DrawerTitle style={{ color: 'var(--text-primary)' }}>{title}</DrawerTitle>
          ) : (
            <div />
          )}
          <DrawerClose asChild>
            <button
              onClick={onClose}
              aria-label={t('close')}
              className="p-1 rounded-full transition-colors hover:opacity-70"
              style={{ color: 'var(--text-secondary)' }}
            >
              <X size={18} />
            </button>
          </DrawerClose>
        </DrawerHeader>
        <div className="px-4 pb-6">{children}</div>
      </DrawerContent>
    </Drawer>
  );
}
