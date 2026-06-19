import type { ComponentType, ReactNode } from 'react';
import { Button } from '@components/ui';

interface EmptyStateAction {
  label: string;
  onClick: () => void;
}

interface EmptyStateProps {
  icon?: ComponentType<{ size?: number; className?: string }>;
  message: ReactNode;
  action?: EmptyStateAction;
  className?: string;
}

export function EmptyState({ icon: Icon, message, action, className = '' }: EmptyStateProps) {
  return (
    <div className={`py-12 text-center text-sm text-[var(--color-text-secondary)] ${className}`}>
      {Icon && <Icon size={32} className="mx-auto mb-2 text-[var(--color-text-tertiary)]" />}
      <p className="mb-4">{message}</p>
      {action && (
        <Button variant="secondary" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
