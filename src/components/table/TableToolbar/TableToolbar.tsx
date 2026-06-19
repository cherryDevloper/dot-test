import type { ReactNode } from 'react';

interface TableToolbarProps {
  children: ReactNode;
  className?: string;
}

export function TableToolbar({ children, className = '' }: TableToolbarProps) {
  return (
    <div
      className={`border-b border-[var(--color-border-tertiary)] px-4 py-3 sm:px-5 ${className}`}
    >
      {children}
    </div>
  );
}
