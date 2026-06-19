import type { FilterParams } from '@features/products/types/product';
import { getProducts } from '@features/products/api/requests';

/** Drops pagination so export uses the full filtered result set. */
export function toExportFilters(filters: FilterParams): FilterParams {
  return {
    q: filters.q,
    status: filters.status,
    categories: filters.categories,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    minWeight: filters.minWeight,
    maxWeight: filters.maxWeight,
  };
}

/** Fetches every product matching the active filters (ignores current page/size). */
export async function fetchAllFilteredProducts(filters: FilterParams) {
  const filterOnly = toExportFilters(filters);
  const probe = await getProducts({ ...filterOnly, page: 1, limit: 1 });

  if (probe.total === 0) {
    return [];
  }

  const result = await getProducts({ ...filterOnly, page: 1, limit: probe.total });
  return result.data;
}
