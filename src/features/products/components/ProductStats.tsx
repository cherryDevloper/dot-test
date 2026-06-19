import { formatPersianNumber } from '@lib/persian';
import {
  PRODUCT_STAT_CONFIG,
  useProductStatsSection,
} from '@features/products/hooks/useProductStatsSection';
import { ErrorState } from '@components/feedback';
import { Skeleton } from '@components/ui';

export function ProductStats() {
  const { stats, isStatsLoading, isError, errorMessage, refetch } = useProductStatsSection();

  if (isError) {
    return (
      <div className="border-b border-[var(--color-border-tertiary)] px-5 py-4">
        <ErrorState
          title="خطا در بارگذاری آمار"
          message={errorMessage}
          onRetry={() => void refetch()}
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2.5 border-b border-[var(--color-border-tertiary)] px-5 py-4 md:grid-cols-4">
      {PRODUCT_STAT_CONFIG.map((stat) => (
        <div
          key={stat.key}
          className="rounded-[var(--border-radius-md)] bg-[var(--color-background-secondary)] px-4 py-3"
        >
          <div className="mb-1 text-sm text-[var(--color-text-secondary)]">{stat.label}</div>
          {isStatsLoading ? (
            <Skeleton className="h-8 w-14" />
          ) : (
            <div className={`text-2xl font-semibold tabular-nums ${stat.color}`}>
              {formatPersianNumber(stats?.[stat.key] ?? 0)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
