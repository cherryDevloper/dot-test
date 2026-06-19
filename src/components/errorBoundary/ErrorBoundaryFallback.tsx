import { IconAlertTriangle } from '@tabler/icons-react';
import { Button } from '@components/ui';

interface ErrorBoundaryFallbackProps {
  title: string;
  message: string;
  onRetry: () => void;
}

export function ErrorBoundaryFallback({
  title,
  message,
  onRetry,
}: ErrorBoundaryFallbackProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-error-bg)] text-[var(--color-error-text)]">
        <IconAlertTriangle size={28} aria-hidden="true" />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">{title}</h2>
        <p className="mt-2 max-w-md text-sm text-[var(--color-text-secondary)]">{message}</p>
      </div>
      <Button variant="secondary" onClick={onRetry}>
        تلاش مجدد
      </Button>
    </div>
  );
}
