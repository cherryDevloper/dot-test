import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  actions?: ReactNode;
}

export function PageHeader({ title, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[var(--color-border-tertiary)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <h2 className="text-xl font-semibold">{title}</h2>
      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
}
