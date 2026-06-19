import { describe, expect, it, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ReactNode } from 'react';
import { QueryProvider } from '@lib/query';
import { useProductFormFields } from '@features/products/hooks/useProductFormFields';
import {
  productFormSchema,
  type ProductFormInput,
  type ProductFormValues,
} from '@features/products/schemas/productSchema';
import * as skuValidation from '@features/products/hooks/useSkuValidation';

vi.mock('@features/products/hooks/useSkuValidation', async () => {
  const actual = await vi.importActual<typeof skuValidation>(
    '@features/products/hooks/useSkuValidation',
  );
  return {
    ...actual,
    useSkuValidation: vi.fn(),
  };
});

const mockUseSkuValidation = vi.mocked(skuValidation.useSkuValidation);

function createWrapper(defaultValues: Partial<ProductFormValues> = {}) {
  return function Wrapper({ children }: { children: ReactNode }) {
    const methods = useForm<ProductFormInput, unknown, ProductFormValues>({
      resolver: zodResolver(productFormSchema),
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
      mode: 'onBlur',
    });

    return (
      <QueryProvider>
        <FormProvider {...methods}>{children}</FormProvider>
      </QueryProvider>
    );
  };
}

describe('useProductFormFields', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseSkuValidation.mockReturnValue({ status: 'idle' });
  });

  it('requires weight for electronics category', () => {
    const { result } = renderHook(() => useProductFormFields(), {
      wrapper: createWrapper({ category: 'الکترونیک' }),
    });

    expect(result.current.isWeightRequired).toBe(true);
  });

  it('does not require weight for non-electronics category', () => {
    const { result } = renderHook(() => useProductFormFields(), {
      wrapper: createWrapper({ category: 'پوشاک' }),
    });

    expect(result.current.isWeightRequired).toBe(false);
  });

  it('blocks submit when SKU validation is checking', () => {
    mockUseSkuValidation.mockReturnValue({ status: 'checking' });

    const { result } = renderHook(() => useProductFormFields(), {
      wrapper: createWrapper({ sku: 'EL-9999' }),
    });

    expect(result.current.isSkuBlocked).toBe(true);
    expect(result.current.showSkuInputSuccess).toBe(false);
  });

  it('shows success state when SKU is valid', () => {
    mockUseSkuValidation.mockReturnValue({ status: 'valid' });

    const { result } = renderHook(() => useProductFormFields(), {
      wrapper: createWrapper({ sku: 'EL-9999' }),
    });

    expect(result.current.isSkuBlocked).toBe(false);
    expect(result.current.showSkuInputSuccess).toBe(true);
    expect(result.current.showSkuInputError).toBe(false);
  });

  it('shows async error state on SKU input', () => {
    mockUseSkuValidation.mockReturnValue({ status: 'invalid' });

    const { result } = renderHook(() => useProductFormFields(), {
      wrapper: createWrapper({ sku: 'EL-1001' }),
    });

    expect(result.current.showSkuInputError).toBe(true);
    expect(result.current.isSkuBlocked).toBe(true);
  });

  it('hides format error display when SKU format is valid', async () => {
    mockUseSkuValidation.mockReturnValue({ status: 'valid' });

    const { result } = renderHook(() => useProductFormFields(), {
      wrapper: createWrapper({ sku: 'SE-0000' }),
    });

    await waitFor(() => {
      expect(result.current.showSkuFormatError).toBeUndefined();
      expect(result.current.showSkuInputSuccess).toBe(true);
    });
  });

  it('exposes dropdown options for category and status', () => {
    const { result } = renderHook(() => useProductFormFields(), {
      wrapper: createWrapper(),
    });

    expect(result.current.categoryOptions.length).toBeGreaterThan(0);
    expect(result.current.statusOptions.length).toBeGreaterThan(0);
  });
});
