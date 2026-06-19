import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import type { Product } from '@features/products/types/product';
import { useProductFilters } from '@features/products/hooks/useProductFilters';
import {
  prefetchProductStats,
  prefetchProducts,
  useProductMutations,
} from '@features/products/api';
import { useQueryClient } from '@lib/query';
import { formatPersianNumber } from '@lib/persian';
import { exportProductsToCsv } from '@features/products/utils/exportCsv';
import { fetchAllFilteredProducts } from '@features/products/utils/fetchAllFilteredProducts';

export function useProductsPage() {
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
  } = useProductFilters();

  const queryClient = useQueryClient();
  const mutations = useProductMutations(filters);

  useEffect(() => {
    void prefetchProductStats(queryClient);
    void prefetchProducts(queryClient, filters);
  }, [queryClient, filters]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const openCreateForm = useCallback(() => {
    setEditingProduct(null);
    setIsFormOpen(true);
  }, []);

  const openEditForm = useCallback((product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingProduct(null);
  }, []);

  const openDeleteDialog = useCallback((product: Product) => {
    setDeletingProduct(product);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setDeletingProduct(null);
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!deletingProduct) return;
    const deletingToast = toast.loading('در حال حذف...');
    try {
      await mutations.deleteMutation.mutateAsync(deletingProduct.id);
      toast.success('محصول با موفقیت حذف شد');
      setDeletingProduct(null);
    } catch {
      // Error surfaced via mutation / global handler
    } finally {
      toast.dismiss(deletingToast);
    }
  }, [deletingProduct, mutations.deleteMutation]);

  const exportCsv = useCallback(async () => {
    setIsExporting(true);
    try {
      const products = await fetchAllFilteredProducts(filters);
      if (products.length === 0) {
        toast.error('محصولی برای خروجی وجود ندارد');
        return;
      }
      exportProductsToCsv(products);
      toast.success(`${formatPersianNumber(products.length)} محصول در فایل CSV ذخیره شد`);
    } catch {
      toast.error('خطا در ایجاد خروجی CSV');
    } finally {
      setIsExporting(false);
    }
  }, [filters]);

  return {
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
    isDeleting: mutations.deleteMutation.isPending,
    mutations,
    openCreateForm,
    openEditForm,
    closeForm,
    openDeleteDialog,
    closeDeleteDialog,
    confirmDelete,
    exportCsv,
  };
}
