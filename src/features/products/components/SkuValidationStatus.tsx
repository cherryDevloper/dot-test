import { Spinner } from '@components/ui';
import type { SkuValidationStatus } from '@features/products/hooks/useSkuValidation';

interface SkuValidationStatusProps {
  status: SkuValidationStatus;
}

export function SkuValidationStatusMessage({ status }: SkuValidationStatusProps) {
  switch (status) {
    case 'checking':
      return (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--color-info-text)]">
          <Spinner size="sm" /> بررسی یکتایی SKU...
        </p>
      );
    case 'valid':
      return (
        <p className="mt-1.5 text-xs text-[var(--color-success-text)]">✓ SKU معتبر است</p>
      );
    case 'invalid':
      return (
        <p className="mt-1.5 text-xs text-[var(--color-error-text)]">✗ این SKU قبلاً استفاده شده</p>
      );
    case 'error':
      return (
        <p className="mt-1.5 text-xs text-[var(--color-error-text)]">✗ خطا در بررسی SKU</p>
      );
    default:
      return null;
  }
}
