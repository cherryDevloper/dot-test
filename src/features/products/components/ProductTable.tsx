import { IconPackage } from '@tabler/icons-react';
import type { FilterParams, Product } from '@features/products/types/product';
import { PAGE_SIZE_OPTIONS } from '@features/products/types/product';
import { useProductTable } from '@features/products/hooks/useProductTable';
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
      <div aria-busy="true" aria-live="polite">
        <Table
          data={[]}
          columns={columns}
          isLoading
          loadingRowCount={pageSize}
          getRowId={(row) => row.id}
        />
        {!isPending && total > 0 && (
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
            showPageInput
          />
        )}
      </div>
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
    <>
      <VirtualizedTable data={rows} columns={columns} getRowId={(row) => row.id} />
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
        showPageInput
      />
    </>
  );
}
