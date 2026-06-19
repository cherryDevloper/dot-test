import { useProductStats } from '@features/products/api';

export const PRODUCT_STAT_CONFIG = [
  { key: 'total' as const, label: 'کل محصولات', color: 'text-[var(--color-brand)]' },
  { key: 'active' as const, label: 'فعال', color: 'text-[var(--color-success)]' },
  { key: 'draft' as const, label: 'پیش‌نویس', color: 'text-[var(--color-warning)]' },
  { key: 'inactive' as const, label: 'غیرفعال', color: 'text-[var(--color-text-secondary)]' },
] as const;

export function useProductStatsSection() {
  const { data, isPending, isFetching, isError, error, refetch } = useProductStats();
  const isStatsLoading = isPending || isFetching;
  const errorMessage = error instanceof Error ? error.message : 'خطای ناشناخته';

  return {
    stats: data,
    isStatsLoading,
    isError,
    errorMessage,
    refetch,
  };
}
