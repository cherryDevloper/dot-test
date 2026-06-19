import { lazy, Suspense } from 'react';
import { IconDownload, IconPlus } from '@tabler/icons-react';
import { ProductStats } from '@features/products/components/ProductStats';
import { ProductFilters } from '@features/products/components/ProductFilters';
import { ProductTable } from '@features/products/components/ProductTable';
import { useProductsPage } from '@features/products/hooks/useProductsPage';
import { DashboardLayout, PageHeader, useDashboardLayout } from '@components/layout';
import { Button } from '@components/ui';

const ProductFormModal = lazy(() =>
  import('@features/products/components/ProductFormModal').then((module) => ({
    default: module.ProductFormModal,
  })),
);

const DeleteConfirmDialog = lazy(() =>
  import('@features/products/components/DeleteConfirmDialog').then((module) => ({
    default: module.DeleteConfirmDialog,
  })),
);

export function ProductsPage() {
  const page = useProductsPage();
  const layout = useDashboardLayout();

  const {
    filters,
    searchInput,
    setSearchInput,
    setStatus,
    setCategories,
    setPage,
    setPageSize,
    setPriceRange,
    setWeightRange,
    clearFilters,
    isFormOpen,
    editingProduct,
    deletingProduct,
    isExporting,
    isDeleting,
    mutations,
    openCreateForm,
    openEditForm,
    closeForm,
    openDeleteDialog,
    closeDeleteDialog,
    confirmDelete,
    exportCsv,
  } = page;

  return (
    <DashboardLayout
      sidebarOpen={layout.sidebarOpen}
      collapsed={layout.collapsed}
      onMenuClick={layout.toggleSidebar}
      onToggleCollapse={layout.toggleCollapsed}
      onCloseSidebar={layout.closeSidebar}
      header={
        <PageHeader
          title="مدیریت محصولات"
          actions={
            <>
              <Button
                variant="secondary"
                onClick={() => void exportCsv()}
                loading={isExporting}
                className="flex-1 sm:flex-none"
              >
                <IconDownload size={15} />
                خروجی CSV
              </Button>
              <Button className="flex-1 sm:flex-none" onClick={openCreateForm}>
                <IconPlus size={15} />
                افزودن محصول
              </Button>
            </>
          }
        />
      }
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <ProductStats />

        <ProductFilters
          filters={filters}
          searchInput={searchInput}
          onSearchChange={setSearchInput}
          status={filters.status}
          onStatusChange={setStatus}
          categories={filters.categories ?? []}
          onCategoriesChange={setCategories}
          onPriceRangeChange={setPriceRange}
          onWeightRangeChange={setWeightRange}
          onClearFilters={clearFilters}
        />

        <ProductTable
          filters={filters}
          onEdit={openEditForm}
          onDelete={openDeleteDialog}
          onClearFilters={clearFilters}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
        />
      </div>

      {isFormOpen && (
        <Suspense fallback={null}>
          <ProductFormModal
            isOpen={isFormOpen}
            product={editingProduct}
            onClose={closeForm}
            mutations={mutations}
          />
        </Suspense>
      )}

      {deletingProduct && (
        <Suspense fallback={null}>
          <DeleteConfirmDialog
            product={deletingProduct}
            isDeleting={isDeleting}
            onConfirm={() => void confirmDelete()}
            onCancel={closeDeleteDialog}
          />
        </Suspense>
      )}
    </DashboardLayout>
  );
}
