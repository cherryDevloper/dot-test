import { IconDownload, IconPlus } from '@tabler/icons-react';
import { ProductStats } from '@features/products/components/ProductStats';
import { ProductFilters } from '@features/products/components/ProductFilters';
import { ProductTable } from '@features/products/components/ProductTable';
import { ProductFormModal } from '@features/products/components/ProductFormModal';
import { DeleteConfirmDialog } from '@features/products/components/DeleteConfirmDialog';
import { useProductsPage } from '@features/products/hooks/useProductsPage';
import { DashboardLayout, PageHeader, useDashboardLayout } from '@components/layout';
import { Button } from '@components/ui';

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
      <ProductStats />

      <ProductFilters
        filters={filters}
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        status={filters.status}
        onStatusChange={setStatus}
        categories={filters.categories ?? []}
        onCategoriesChange={setCategories}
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

      <ProductFormModal
        isOpen={isFormOpen}
        product={editingProduct}
        onClose={closeForm}
        mutations={mutations}
      />

      <DeleteConfirmDialog
        product={deletingProduct}
        isDeleting={isDeleting}
        onConfirm={() => void confirmDelete()}
        onCancel={closeDeleteDialog}
      />
    </DashboardLayout>
  );
}
