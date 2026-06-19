import type { ButtonHTMLAttributes } from 'react';
import { Spinner } from '@components/ui/spinner';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-brand)] text-white border border-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] disabled:opacity-60',
  secondary:
    'bg-[var(--color-background-primary)] text-[var(--color-text-primary)] border border-[var(--color-border-secondary)] hover:bg-[var(--color-background-secondary)] disabled:opacity-60',
  danger:
    'bg-[var(--color-error)] text-white border border-[var(--color-error)] hover:opacity-90 disabled:opacity-60',
  ghost:
    'bg-transparent text-[var(--color-text-secondary)] border border-transparent hover:bg-[var(--color-background-secondary)] disabled:opacity-60',
};

export function Button({
  variant = 'primary',
  loading = false,
  disabled,
  children,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--border-radius-md)] px-4 py-2 text-base transition-colors disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
}
