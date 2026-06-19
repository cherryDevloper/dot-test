import { IconX } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { IconButton } from '@components/ui/iconButton';
import { useModal } from './useModal';

type ModalSize = 'md' | 'lg' | 'xl';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: ModalSize;
  children: ReactNode;
  footer?: ReactNode;
}

const sizeClasses: Record<ModalSize, string> = {
  md: 'max-w-md',
  lg: 'max-w-2xl',
  xl: 'max-w-3xl',
};

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  size = 'md',
  children,
  footer,
}: ModalProps) {
  const { dialogRef } = useModal({ isOpen, onClose });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-[var(--color-overlay)]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby={description ? 'modal-description' : undefined}
        className={`relative z-10 flex max-h-[min(92vh,880px)] w-full flex-col overflow-hidden rounded-[var(--border-radius-lg)] border border-[var(--color-border-tertiary)] bg-[var(--color-background-primary)] shadow-2xl ${sizeClasses[size]}`}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--color-border-tertiary)] px-6 py-5">
          <div className="min-w-0">
            <h2 id="modal-title" className="text-xl font-semibold text-[var(--color-text-primary)]">
              {title}
            </h2>
            {description && (
              <p id="modal-description" className="mt-1 text-sm text-[var(--color-text-secondary)]">
                {description}
              </p>
            )}
          </div>
          <IconButton onClick={onClose} aria-label="بستن" className="shrink-0">
            <IconX size={16} />
          </IconButton>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {footer && (
          <div className="flex shrink-0 items-center justify-end gap-3 border-t border-[var(--color-border-tertiary)] bg-[var(--color-background-secondary)] px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
