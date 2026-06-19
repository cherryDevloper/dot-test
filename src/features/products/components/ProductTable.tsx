import { IconPackage } from '@tabler/icons-react';
import type { FilterParams, Product } from '@features/products/types/product';
import { PAGE_SIZE_OPTIONS } from '@features/products/types/product';
import { useProductTable } from '@features/products/hooks/useProductTable';
import { useMediaQuery } from '@lib/hooks';
import { Table, TablePagination, VirtualizedTable } from '@components/table';
import { EmptyState, ErrorState } from '@components/feedback';

interface ProductTableProps {
  filters: FilterParams;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onClearFilters: () => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (limit: number) => void;
}

export function ProductTable({
  filters,
  onEdit,
  onDelete,
  onClearFilters,
  onPageChange,
  onPageSizeChange,
}: ProductTableProps) {
  const isCompactTable = useMediaQuery('(max-width: 1023px)');
  const {
    columns,
    rows,
    total,
    isTableLoading,
    isPending,
    isError,
    errorMessage,
    refetch,
    isEmpty,
    pageSize,
    totalPages,
    currentPage,
  } = useProductTable({ filters, onEdit, onDelete });

  const pagination = (
    <TablePagination
      currentPage={currentPage}
      totalPages={totalPages}
      total={total}
      pageSize={pageSize}
      pageSizeOptions={PAGE_SIZE_OPTIONS}
      onPageChange={onPageChange}
      onPageSizeChange={onPageSizeChange}
      itemLabel="محصول"
      pageSizeAriaLabel="تعداد محصول در هر صفحه"
      showPageInput={!isCompactTable}
    />
  );

  if (isError && !isTableLoading) {
    return (
      <ErrorState
        title="خطا در بارگذاری محصولات"
        message={errorMessage}
        onRetry={() => void refetch()}
      />
    );
  }

  if (isTableLoading) {
    return (
      <section className="flex min-h-0 flex-1 flex-col" aria-busy="true" aria-live="polite">
        <Table
          data={[]}
          columns={columns}
          isLoading
          loadingRowCount={pageSize}
          getRowId={(row) => row.id}
          className="min-h-[min(50vh,20rem)]"
        />
        {!isPending && total > 0 && pagination}
      </section>
    );
  }

  if (isEmpty) {
    return (
      <EmptyState
        icon={IconPackage}
        message="محصولی یافت نشد"
        action={{ label: 'پاک کردن فیلترها', onClick: onClearFilters }}
      />
    );
  }

  return (
    <section className="flex min-h-0 flex-1 flex-col">
      {isCompactTable ? (
        <Table data={rows} columns={columns} getRowId={(row) => row.id} className="min-h-[min(50vh,20rem)]" />
      ) : (
        <VirtualizedTable data={rows} columns={columns} getRowId={(row) => row.id} />
      )}
      {pagination}
    </section>
  );
}
