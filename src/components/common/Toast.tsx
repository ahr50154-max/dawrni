'use client';

import { toast as sonnerToast } from 'sonner';

export const toast = {
  success: (message: string) =>
    sonnerToast.success(message, {
      style: { background: 'var(--bg-surface)', color: 'var(--success)', border: '1px solid var(--success)' },
    }),
  error: (message: string) =>
    sonnerToast.error(message, {
      style: { background: 'var(--bg-surface)', color: 'var(--error)', border: '1px solid var(--error)' },
    }),
  info: (message: string) =>
    sonnerToast(message, {
      style: { background: 'var(--bg-surface)', color: 'var(--accent-orange)', border: '1px solid var(--accent-orange)' },
    }),
  warning: (message: string) =>
    sonnerToast.warning(message, {
      style: { background: 'var(--bg-surface)', color: 'var(--warning)', border: '1px solid var(--warning)' },
    }),
};
