type BadgeVariant = 'green' | 'amber' | 'gray' | 'blue';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  green: 'bg-[var(--color-success-bg)] text-[var(--color-success-text)]',
  amber: 'bg-[var(--color-warning-bg)] text-[var(--color-warning-text)]',
  gray: 'bg-[var(--color-background-secondary)] text-[var(--color-text-secondary)]',
  blue: 'bg-[var(--color-brand-muted)] text-[var(--color-brand-text)]',
};

export function Badge({ children, variant = 'gray' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}
