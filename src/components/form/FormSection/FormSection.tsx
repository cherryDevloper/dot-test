import type { ReactNode } from 'react';

interface FormSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <section className="rounded-[var(--border-radius-lg)] border border-[var(--color-border-tertiary)] bg-[var(--color-background-secondary)] p-5">
      <div className="mb-4 border-b border-[var(--color-border-tertiary)] pb-3">
        <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">{title}</h3>
        {description && (
          <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-tertiary)]">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
