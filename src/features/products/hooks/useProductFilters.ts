import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SEARCH_DEBOUNCE_MS } from '@lib/constants';
import { useDebounce } from '@lib/hooks';
import {
  PRODUCT_CATEGORIES,
  type FilterParams,
  type ProductCategory,
  type ProductStatus,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
} from '@features/products/types/product';

function parseCategories(raw: string | null): ProductCategory[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((c) => c.trim())
    .filter((c): c is ProductCategory =>
      PRODUCT_CATEGORIES.includes(c as ProductCategory),
    );
}

function parsePageSize(raw: string | null): number {
  const limit = Number(raw ?? String(DEFAULT_PAGE_SIZE));
  if (Number.isNaN(limit) || limit < 1) return DEFAULT_PAGE_SIZE;
  return (PAGE_SIZE_OPTIONS as readonly number[]).includes(limit) ? limit : DEFAULT_PAGE_SIZE;
}

function parseFiltersFromParams(searchParams: URLSearchParams): FilterParams {
  const q = searchParams.get('q') ?? '';
  const status = (searchParams.get('status') ?? '') as ProductStatus | '';
  const categories = parseCategories(searchParams.get('category'));
  const page = Number(searchParams.get('page') ?? '1');
  const limit = parsePageSize(searchParams.get('limit'));

  return {
    q: q || undefined,
    status: status || undefined,
    categories: categories.length > 0 ? categories : undefined,
    page: Number.isNaN(page) || page < 1 ? 1 : page,
    limit,
  };
}

function filtersToSearchParams(filters: FilterParams): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.status) params.set('status', filters.status);
  if (filters.categories?.length) params.set('category', filters.categories.join(','));
  if (filters.page && filters.page > 1) params.set('page', String(filters.page));
  if (filters.limit && filters.limit !== DEFAULT_PAGE_SIZE) {
    params.set('limit', String(filters.limit));
  }
  return params;
}

/**
 * Syncs product filter state with URL search params.
 * Search input is debounced before updating the URL.
 */
export function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(() => searchParams.get('q') ?? '');
  const debouncedSearch = useDebounce(searchInput.trim(), SEARCH_DEBOUNCE_MS);

  const filters = useMemo(
    () => parseFiltersFromParams(searchParams),
    [searchParams],
  );

  const updateFilters = useCallback(
    (updates: Partial<FilterParams>) => {
      const next: FilterParams = {
        ...filters,
        ...updates,
      };
      setSearchParams(filtersToSearchParams(next), { replace: true });
    },
    [filters, setSearchParams],
  );

  useEffect(() => {
    const currentInput = searchInput.trim();
    if (debouncedSearch !== currentInput) return;

    const currentQ = filters.q ?? '';
    if (debouncedSearch !== currentQ) {
      updateFilters({ q: debouncedSearch || undefined, page: 1 });
    }
  }, [debouncedSearch, searchInput, filters.q, updateFilters]);

  const setStatus = useCallback(
    (status: ProductStatus | '') => {
      updateFilters({ status: status || undefined, page: 1 });
    },
    [updateFilters],
  );

  const setCategories = useCallback(
    (categories: ProductCategory[]) => {
      updateFilters({ categories: categories.length > 0 ? categories : undefined, page: 1 });
    },
    [updateFilters],
  );

  const setPage = useCallback(
    (page: number) => {
      updateFilters({ page });
    },
    [updateFilters],
  );

  const setPageSize = useCallback(
    (limit: number) => {
      updateFilters({ limit, page: 1 });
    },
    [updateFilters],
  );

  const clearFilters = useCallback(() => {
    setSearchInput('');
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams]);

  return {
    filters,
    searchInput,
    setSearchInput,
    setStatus,
    setCategories,
    setPage,
    setPageSize,
    clearFilters,
  };
}
