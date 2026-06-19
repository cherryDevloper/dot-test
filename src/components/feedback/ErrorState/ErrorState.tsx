import { Button } from '@components/ui';

interface ErrorStateProps {
  title: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({
  title,
  message,
  onRetry,
  retryLabel = 'تلاش مجدد',
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <p className="mb-2 text-base font-semibold text-[var(--color-text-primary)]">{title}</p>
      <p className="mb-4 text-sm text-[var(--color-text-secondary)]">{message}</p>
      {onRetry && (
        <Button variant="danger" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
