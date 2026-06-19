import type { QueryClient } from '@tanstack/react-query';
import { normalizeSearchText } from '@lib/persian';
import type {
  FilterParams,
  PaginatedResponse,
  Product,
  ProductStats,
  ProductStatus,
} from '@features/products/types/product';
import { productKeys } from './keys';

type ListData = PaginatedResponse<Product>;

export function productMatchesFilters(
  product: Pick<Product, 'name' | 'sku' | 'category' | 'status'>,
  filters: FilterParams,
): boolean {
  const q = normalizeSearchText(filters.q ?? '');
  if (q) {
    const haystack = normalizeSearchText(`${product.name} ${product.sku}`);
    if (!haystack.includes(q)) return false;
  }
  if (filters.status && product.status !== filters.status) return false;
  if (filters.categories?.length && !filters.categories.includes(product.category)) {
    return false;
  }
  return true;
}

export function getStatsSnapshot(queryClient: QueryClient): ProductStats | undefined {
  return queryClient.getQueryData<ProductStats>(productKeys.stats());
}

export function setStatsSnapshot(
  queryClient: QueryClient,
  snapshot: ProductStats | undefined,
): void {
  if (snapshot) {
    queryClient.setQueryData(productKeys.stats(), snapshot);
  }
}

export function patchStats(
  queryClient: QueryClient,
  updater: (prev: ProductStats) => ProductStats,
): void {
  const prev = queryClient.getQueryData<ProductStats>(productKeys.stats());
  if (!prev) return;
  queryClient.setQueryData(productKeys.stats(), updater(prev));
}

export function applyStatsForCreate(queryClient: QueryClient, status: ProductStatus): void {
  patchStats(queryClient, (prev) => ({
    ...prev,
    total: prev.total + 1,
    [status]: prev[status] + 1,
  }));
}

export function applyStatsForDelete(queryClient: QueryClient, product: Product): void {
  patchStats(queryClient, (prev) => ({
    ...prev,
    total: Math.max(0, prev.total - 1),
    [product.status]: Math.max(0, prev[product.status] - 1),
  }));
}

export function applyStatsForStatusChange(
  queryClient: QueryClient,
  from: ProductStatus,
  to: ProductStatus,
): void {
  if (from === to) return;
  patchStats(queryClient, (prev) => ({
    ...prev,
    [from]: Math.max(0, prev[from] - 1),
    [to]: prev[to] + 1,
  }));
}

export function prependProductToList(
  queryClient: QueryClient,
  listKey: readonly unknown[],
  filters: FilterParams,
  product: Product,
): void {
  const snapshot = queryClient.getQueryData<ListData>(listKey);
  if (!snapshot) return;

  const page = snapshot.page ?? 1;
  const matches = productMatchesFilters(product, filters);

  if (page === 1 && matches) {
    queryClient.setQueryData<ListData>(listKey, {
      ...snapshot,
      data: [product, ...snapshot.data].slice(0, snapshot.limit),
      total: snapshot.total + 1,
    });
    return;
  }

  queryClient.setQueryData<ListData>(listKey, {
    ...snapshot,
    total: snapshot.total + 1,
  });
}

export function replaceProductInList(
  queryClient: QueryClient,
  listKey: readonly unknown[],
  productId: string,
  product: Product,
): void {
  const snapshot = queryClient.getQueryData<ListData>(listKey);
  if (!snapshot) return;

  queryClient.setQueryData<ListData>(listKey, {
    ...snapshot,
    data: snapshot.data.map((item) => (item.id === productId ? product : item)),
  });
}
