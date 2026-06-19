import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  danger?: boolean;
}

export function IconButton({
  children,
  danger = false,
  className = '',
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex h-7 w-7 items-center justify-center rounded-[var(--border-radius-md)] border border-[var(--color-border-tertiary)] bg-transparent text-[var(--color-text-secondary)] transition-all hover:bg-[var(--color-background-secondary)] hover:text-[var(--color-text-primary)] disabled:cursor-not-allowed disabled:opacity-50 ${
        danger
          ? 'hover:border-[var(--color-danger-hover-border)] hover:bg-[var(--color-danger-hover-bg)] hover:text-[var(--color-error-text)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
