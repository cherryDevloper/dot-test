import type { ReactNode } from 'react';

interface FormGroupProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function FormGroup({
  id,
  label,
  required,
  hint,
  error,
  children,
  className = '',
}: FormGroupProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-[var(--color-text-secondary)]">
        {label}
        {required && <span className="text-[var(--color-error)]"> *</span>}
        {hint && (
          <span className="ms-1 text-xs font-normal text-[var(--color-text-tertiary)]">{hint}</span>
        )}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-[var(--color-error-text)]">{error}</p>}
    </div>
  );
}
