import { describe, expect, it, vi, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { FormProvider, useForm } from 'react-hook-form';
import type { ReactNode } from 'react';
import { QueryProvider } from '@lib/query';
import { useSkuValidation } from '@features/products/hooks/useSkuValidation';
import type { ProductFormValues } from '@features/products/schemas/productSchema';
import * as productApi from '@features/products/api/queries';

vi.mock('@features/products/api/queries', async () => {
  const actual = await vi.importActual<typeof productApi>('@features/products/api/queries');
  return {
    ...actual,
    useSkuCheck: vi.fn(),
  };
});

const mockUseSkuCheck = vi.mocked(productApi.useSkuCheck);

function createWrapper(defaultValues: Partial<ProductFormValues> = {}) {
  return function Wrapper({ children }: { children: ReactNode }) {
    const methods = useForm<ProductFormValues>({
      defaultValues: {
        name: '',
        sku: '',
        category: 'الکترونیک',
        price: 0,
        stock: 0,
        weight: 0,
        status: 'draft',
        ...defaultValues,
      },
    });

    return (
      <QueryProvider>
        <FormProvider {...methods}>{children}</FormProvider>
      </QueryProvider>
    );
  };
}

describe('useSkuValidation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseSkuCheck.mockReturnValue({
      data: undefined,
      isFetching: false,
      isPending: false,
      isError: false,
      isFetched: false,
    } as never);
  });

  it('returns idle for empty SKU', () => {
    const { result } = renderHook(() => useSkuValidation(), {
      wrapper: createWrapper(),
    });

    expect(result.current.status).toBe('idle');
    expect(mockUseSkuCheck).toHaveBeenCalledWith('', undefined);
  });

  it('returns idle for invalid SKU format', () => {
    const { result } = renderHook(() => useSkuValidation(), {
      wrapper: createWrapper({ sku: 'invalid' }),
    });

    expect(result.current.status).toBe('idle');
    expect(mockUseSkuCheck).toHaveBeenCalledWith('', undefined);
  });

  it('returns checking while SKU check is pending', () => {
    mockUseSkuCheck.mockReturnValue({
      data: undefined,
      isFetching: true,
      isPending: true,
      isError: false,
      isFetched: false,
    } as never);

    const { result } = renderHook(() => useSkuValidation(), {
      wrapper: createWrapper({ sku: 'EL-9999' }),
    });

    expect(result.current.status).toBe('checking');
    expect(mockUseSkuCheck).toHaveBeenCalledWith('EL-9999', undefined);
  });

  it('returns valid when SKU is unique', () => {
    mockUseSkuCheck.mockReturnValue({
      data: { isUnique: true },
      isFetching: false,
      isPending: false,
      isError: false,
      isFetched: true,
    } as never);

    const { result } = renderHook(() => useSkuValidation(), {
      wrapper: createWrapper({ sku: 'el-9999' }),
    });

    expect(result.current.status).toBe('valid');
    expect(mockUseSkuCheck).toHaveBeenCalledWith('EL-9999', undefined);
  });

  it('returns invalid when SKU already exists', () => {
    mockUseSkuCheck.mockReturnValue({
      data: { isUnique: false },
      isFetching: false,
      isPending: false,
      isError: false,
      isFetched: true,
    } as never);

    const { result } = renderHook(() => useSkuValidation(), {
      wrapper: createWrapper({ sku: 'EL-1001' }),
    });

    expect(result.current.status).toBe('invalid');
  });

  it('returns error when SKU check fails', () => {
    mockUseSkuCheck.mockReturnValue({
      data: undefined,
      isFetching: false,
      isPending: false,
      isError: true,
      isFetched: true,
    } as never);

    const { result } = renderHook(() => useSkuValidation(), {
      wrapper: createWrapper({ sku: 'EL-9999' }),
    });

    expect(result.current.status).toBe('error');
  });

  it('passes excludeId when editing a product', () => {
    mockUseSkuCheck.mockReturnValue({
      data: { isUnique: true },
      isFetching: false,
      isPending: false,
      isError: false,
      isFetched: true,
    } as never);

    renderHook(() => useSkuValidation('product-42'), {
      wrapper: createWrapper({ sku: 'EL-1001' }),
    });

    expect(mockUseSkuCheck).toHaveBeenCalledWith('EL-1001', 'product-42');
  });
});
