import { describe, expect, it } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import type { ReactNode } from 'react';
import { QueryProvider } from '@lib/query';
import { useProductMutations, useProducts } from '@features/products/api';
import { getProducts } from '@features/products/api/requests';

function createWrapper({ children }: { children: ReactNode }) {
  return <QueryProvider>{children}</QueryProvider>;
}

const filters = { page: 1, limit: 10 };

const newProduct = {
  name: 'محصول تست',
  sku: 'ZZ-9999',
  category: 'کتاب' as const,
  price: 100000,
  stock: 5,
  weight: 0.5,
  status: 'draft' as const,
};

describe('useProductMutations', () => {
  it('creates a product and updates the list cache', async () => {
    const { result } = renderHook(
      () => ({
        mutations: useProductMutations(filters),
        query: useProducts(filters),
      }),
      { wrapper: createWrapper },
    );

    await waitFor(() => expect(result.current.query.isSuccess).toBe(true));
    const initialTotal = result.current.query.data?.total ?? 0;

    await act(async () => {
      await result.current.mutations.createMutation.mutateAsync(newProduct);
    });

    await waitFor(() => {
      expect(result.current.query.data?.total).toBe(initialTotal + 1);
      expect(
        result.current.query.data?.data.some((item) => item.sku === 'ZZ-9999'),
      ).toBe(true);
    });
  });

  it('updates a product in the list cache', async () => {
    const list = await getProducts(filters);
    const target = list.data[0]!;
    const updatedName = 'نام ویرایش‌شده تست';

    const { result } = renderHook(
      () => ({
        mutations: useProductMutations(filters),
        query: useProducts(filters),
      }),
      { wrapper: createWrapper },
    );

    await waitFor(() => expect(result.current.query.isSuccess).toBe(true));

    await act(async () => {
      await result.current.mutations.updateMutation.mutateAsync({
        id: target.id,
        data: { name: updatedName },
      });
    });

    await waitFor(() => {
      const updated = result.current.query.data?.data.find((item) => item.id === target.id);
      expect(updated?.name).toBe(updatedName);
    });
  });

  it('deletes a product from the list cache', async () => {
    const list = await getProducts(filters);
    const target = list.data[0]!;

    const { result } = renderHook(
      () => ({
        mutations: useProductMutations(filters),
        query: useProducts(filters),
      }),
      { wrapper: createWrapper },
    );

    await waitFor(() => expect(result.current.query.isSuccess).toBe(true));
    const initialTotal = result.current.query.data?.total ?? 0;

    await act(async () => {
      await result.current.mutations.deleteMutation.mutateAsync(target.id);
    });

    await waitFor(() => {
      expect(result.current.query.data?.total).toBe(initialTotal - 1);
      expect(
        result.current.query.data?.data.some((item) => item.id === target.id),
      ).toBe(false);
    });
  });
});
