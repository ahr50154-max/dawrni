'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Modal } from './Modal';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  body?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  /** If provided, user must type this phrase to confirm */
  typedGate?: string;
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  body,
  confirmLabel,
  cancelLabel,
  destructive = false,
  typedGate,
}: ConfirmDialogProps) {
  const t = useTranslations('confirmDialog');
  const [typed, setTyped] = useState('');

  const canConfirm = typedGate ? typed === typedGate : true;

  const handleConfirm = () => {
    if (!canConfirm) return;
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="flex flex-col gap-4">
        {body && (
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {body}
          </p>
        )}

        {typedGate && (
          <div className="flex flex-col gap-1">
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Type <strong>{typedGate}</strong> to confirm
            </p>
            <input
              type="text"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              className="px-3 py-2 rounded-lg text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                color: 'var(--text-primary)',
                border: '1px solid var(--divider)',
              }}
            />
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
            style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }}
          >
            {cancelLabel ?? t('cancelButton')}
          </button>
          <button
            onClick={handleConfirm}
            disabled={!canConfirm}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-40"
            style={{ backgroundColor: destructive ? 'var(--error)' : 'var(--accent-orange)' }}
          >
            {confirmLabel ?? t('confirmButton')}
          </button>
        </div>
      </div>
    </Modal>
  );
}
