import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryProvider } from '@lib/query';
import { ProductFormModal } from '@features/products/components/ProductFormModal';
import * as skuApi from '@features/products/api/requests/sku';

vi.mock('@features/products/api/requests/sku', () => ({
  checkSkuUnique: vi.fn(),
}));

const mockCheckSkuUnique = vi.mocked(skuApi.checkSkuUnique);

const mockMutations = {
  createMutation: {
    mutate: vi.fn(),
    mutateAsync: vi.fn().mockResolvedValue({}),
    isPending: false,
    error: null,
    reset: vi.fn(),
  },
  updateMutation: {
    mutate: vi.fn(),
    mutateAsync: vi.fn().mockResolvedValue({}),
    isPending: false,
    error: null,
    reset: vi.fn(),
  },
  deleteMutation: {
    mutate: vi.fn(),
    mutateAsync: vi.fn(),
    isPending: false,
    error: null,
    reset: vi.fn(),
  },
};

function renderModal(isOpen = true) {
  const onClose = vi.fn();

  render(
    <QueryProvider>
      <ProductFormModal
        isOpen={isOpen}
        product={null}
        onClose={onClose}
        mutations={mockMutations as never}
      />
    </QueryProvider>,
  );

  return { onClose };
}

describe('ProductFormModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCheckSkuUnique.mockResolvedValue({ isUnique: true });
  });

  it('shows validation errors for empty submit', async () => {
    renderModal();
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: /افزودن محصول/ }));

    expect(await screen.findByText('نام محصول باید حداقل ۲ کاراکتر باشد')).toBeInTheDocument();
  });

  it('shows async SKU checking state', async () => {
    mockCheckSkuUnique.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve({ isUnique: true }), 100)),
    );

    renderModal();
    const user = userEvent.setup();

    const skuInput = screen.getByLabelText(/SKU/);
    await user.type(skuInput, 'EL-9999');

    await waitFor(
      () => {
        expect(screen.getByText('بررسی یکتایی SKU...')).toBeInTheDocument();
      },
      { timeout: 2000 },
    );

    await waitFor(
      () => {
        expect(screen.getByText('✓ SKU معتبر است')).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
  });

  it('initializes edit mode without repeatedly resetting mutations', () => {
    const product = {
      id: 'product-1',
      name: 'لپ‌تاپ ایسوس VivoBook',
      sku: 'EL-1001',
      category: 'الکترونیک' as const,
      price: 28500000,
      stock: 12,
      weight: 1.8,
      status: 'active' as const,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
    };

    render(
      <QueryProvider>
        <ProductFormModal
          isOpen
          product={product}
          onClose={vi.fn()}
          mutations={mockMutations as never}
        />
      </QueryProvider>,
    );

    expect(mockMutations.createMutation.reset).toHaveBeenCalledTimes(1);
    expect(mockMutations.updateMutation.reset).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('heading', { name: 'ویرایش محصول' })).toBeInTheDocument();
  });

  it('disables submit while SKU is being checked', async () => {
    mockCheckSkuUnique.mockImplementation(() => new Promise(() => {}));

    renderModal();
    const user = userEvent.setup();

    await user.type(screen.getByLabelText(/SKU/), 'EL-9999');

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /افزودن محصول/ })).toBeDisabled();
    });
  });

  it('shows error when SKU is not unique', async () => {
    mockCheckSkuUnique.mockResolvedValue({ isUnique: false });

    renderModal();
    const user = userEvent.setup();

    const skuInput = screen.getByLabelText(/SKU/);
    await user.type(skuInput, 'EL-1001');
    await user.tab();

    await waitFor(
      () => {
        expect(screen.getByText('✗ این SKU قبلاً استفاده شده')).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
  });

  it('clears stale format error after SKU becomes valid', async () => {
    renderModal();
    const user = userEvent.setup();

    const skuInput = screen.getByLabelText(/SKU/);
    await user.type(skuInput, 'se-00');
    await user.tab();

    expect(await screen.findByText(/فرمت SKU باید/)).toBeInTheDocument();

    await user.type(skuInput, '00');

    await waitFor(
      () => {
        expect(screen.queryByText(/فرمت SKU باید/)).not.toBeInTheDocument();
        expect(screen.getByText('✓ SKU معتبر است')).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
  });
});
