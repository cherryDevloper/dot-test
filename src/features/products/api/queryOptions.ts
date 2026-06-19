import type { QueryClient } from '@tanstack/react-query';
import { keepPreviousData, queryOptions } from '@lib/query';
import { SKU_REGEX } from '@lib/regex';
import type { FilterParams } from '@features/products/types/product';
import { productKeys } from './keys';
import { getProductById, getProductStats, getProducts } from './requests';
import { checkSkuUnique } from './requests/sku';

export function productsListQueryOptions(filters: FilterParams) {
  return queryOptions({
    queryKey: productKeys.list(filters),
    queryFn: () => getProducts(filters),
    placeholderData: keepPreviousData,
  });
}

export function productStatsQueryOptions() {
  return queryOptions({
    queryKey: productKeys.stats(),
    queryFn: getProductStats,
  });
}

export function productDetailQueryOptions(id: string) {
  return queryOptions({
    queryKey: productKeys.detail(id),
    queryFn: () => getProductById(id),
  });
}

export function skuCheckQueryOptions(sku: string, excludeId?: string) {
  return queryOptions({
    queryKey: productKeys.skuCheck(sku, excludeId),
    queryFn: () => checkSkuUnique(sku, excludeId),
    enabled: Boolean(sku && SKU_REGEX.test(sku)),
    staleTime: 30_000,
    retry: 1,
  });
}

export function prefetchProducts(queryClient: QueryClient, filters: FilterParams) {
  return queryClient.prefetchQuery(productsListQueryOptions(filters));
}

export function prefetchProductStats(queryClient: QueryClient) {
  return queryClient.prefetchQuery(productStatsQueryOptions());
}

export function ensureProductsData(queryClient: QueryClient, filters: FilterParams) {
  return queryClient.ensureQueryData(productsListQueryOptions(filters));
}

export function ensureProductStatsData(queryClient: QueryClient) {
  return queryClient.ensureQueryData(productStatsQueryOptions());
}
