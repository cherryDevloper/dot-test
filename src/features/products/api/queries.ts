import { useMutation, useQuery, useQueryClient } from '@lib/query';
import type {
  CreateProductDto,
  FilterParams,
  PaginatedResponse,
  Product,
  UpdateProductDto,
} from '@features/products/types/product';
import {
  applyStatsForCreate,
  applyStatsForDelete,
  applyStatsForStatusChange,
  getStatsSnapshot,
  prependProductToList,
  replaceProductInList,
  setStatsSnapshot,
} from './cache';
import { productKeys } from './keys';
import {
  productsListQueryOptions,
  productStatsQueryOptions,
  skuCheckQueryOptions,
} from './queryOptions';
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from './requests';

type ListData = PaginatedResponse<Product>;

export function useProducts(filters: FilterParams) {
  return useQuery(productsListQueryOptions(filters));
}

export function useProductStats() {
  return useQuery(productStatsQueryOptions());
}

export function useSkuCheck(sku: string, excludeId?: string) {
  return useQuery(skuCheckQueryOptions(sku, excludeId));
}

export function useProductMutations(filters: FilterParams) {
  const queryClient = useQueryClient();
  const listKey = productKeys.list(filters);

  const createMutation = useMutation({
    mutationFn: (data: CreateProductDto) => createProduct(data),
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey: listKey });

      const listSnapshot = queryClient.getQueryData<ListData>(listKey);
      const statsSnapshot = getStatsSnapshot(queryClient);
      const tempId = `optimistic-${crypto.randomUUID()}`;

      const optimisticProduct: Product = {
        id: tempId,
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      prependProductToList(queryClient, listKey, filters, optimisticProduct);
      applyStatsForCreate(queryClient, data.status);

      return { listSnapshot, statsSnapshot, tempId };
    },
    onSuccess: (created, _variables, context) => {
      if (context?.tempId) {
        replaceProductInList(queryClient, listKey, context.tempId, created);
      }
    },
    onError: (_error, _variables, context) => {
      if (context?.listSnapshot) {
        queryClient.setQueryData(listKey, context.listSnapshot);
      }
      setStatsSnapshot(queryClient, context?.statsSnapshot);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProductDto }) =>
      updateProduct(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: listKey });
      const listSnapshot = queryClient.getQueryData<ListData>(listKey);
      const statsSnapshot = getStatsSnapshot(queryClient);
      const oldProduct = listSnapshot?.data.find((item) => item.id === id);

      if (listSnapshot) {
        queryClient.setQueryData<ListData>(listKey, {
          ...listSnapshot,
          data: listSnapshot.data.map((item) =>
            item.id === id ? { ...item, ...data, updatedAt: new Date().toISOString() } : item,
          ),
        });
      }

      if (oldProduct && data.status && data.status !== oldProduct.status) {
        applyStatsForStatusChange(queryClient, oldProduct.status, data.status);
      }

      return { listSnapshot, statsSnapshot, oldProduct };
    },
    onSuccess: (updated) => {
      replaceProductInList(queryClient, listKey, updated.id, updated);
    },
    onError: (_error, _variables, context) => {
      if (context?.listSnapshot) {
        queryClient.setQueryData(listKey, context.listSnapshot);
      }
      setStatsSnapshot(queryClient, context?.statsSnapshot);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: listKey });
      const listSnapshot = queryClient.getQueryData<ListData>(listKey);
      const statsSnapshot = getStatsSnapshot(queryClient);
      const deletedProduct = listSnapshot?.data.find((item) => item.id === id);

      if (listSnapshot) {
        queryClient.setQueryData<ListData>(listKey, {
          ...listSnapshot,
          data: listSnapshot.data.filter((item) => item.id !== id),
          total: Math.max(0, listSnapshot.total - 1),
        });
      }

      if (deletedProduct) {
        applyStatsForDelete(queryClient, deletedProduct);
      }

      return { listSnapshot, statsSnapshot };
    },
    onError: (_error, _variables, context) => {
      if (context?.listSnapshot) {
        queryClient.setQueryData(listKey, context.listSnapshot);
      }
      setStatsSnapshot(queryClient, context?.statsSnapshot);
    },
  });

  return {
    createMutation,
    updateMutation,
    deleteMutation,
  };
}
