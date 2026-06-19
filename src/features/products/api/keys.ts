import type { FilterParams } from '@features/products/types/product';

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (filters: FilterParams) => [...productKeys.lists(), filters] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  stats: () => [...productKeys.all, 'stats'] as const,
  skuCheck: (sku: string, excludeId?: string) =>
    [...productKeys.all, 'sku-check', sku, excludeId ?? ''] as const,
};
