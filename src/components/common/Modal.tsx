'use client';

import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { ModalProps } from '@/types';

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const t = useTranslations('modal');

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-[560px] rounded-2xl border-0"
        style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
        aria-modal
        role="dialog"
      >
        {title && (
          <DialogHeader>
            <DialogTitle style={{ color: 'var(--text-primary)' }}>{title}</DialogTitle>
          </DialogHeader>
        )}
        <div>{children}</div>
      </DialogContent>
    </Dialog>
  );
}
