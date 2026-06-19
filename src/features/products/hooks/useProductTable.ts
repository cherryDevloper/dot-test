import type { FilterParams, Product } from '@features/products/types/product';
import { DEFAULT_PAGE_SIZE } from '@features/products/types/product';
import { useProducts } from '@features/products/api';
import { getProductColumns } from '@features/products/components/productColumns';

interface UseProductTableOptions {
  filters: FilterParams;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function useProductTable({ filters, onEdit, onDelete }: UseProductTableOptions) {
  const query = useProducts(filters);
  const { data, isPending, isFetching, isError, error, refetch } = query;
  const columns = getProductColumns({ onEdit, onDelete });

  const pageSize = data?.limit ?? filters.limit ?? DEFAULT_PAGE_SIZE;
  const totalPages = data ? Math.ceil(data.total / pageSize) : 0;
  const currentPage = data?.page ?? filters.page ?? 1;
  const isTableLoading = isPending || isFetching;

  const errorMessage = error instanceof Error ? error.message : 'خطای ناشناخته';

  return {
    columns,
    rows: data?.data ?? [],
    total: data?.total ?? 0,
    isTableLoading,
    isPending,
    isFetching,
    isError,
    errorMessage,
    refetch,
    isEmpty: Boolean(data && data.data.length === 0),
    pageSize,
    totalPages,
    currentPage,
  };
}
