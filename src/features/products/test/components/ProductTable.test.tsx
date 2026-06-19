import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryProvider } from '@lib/query';
import { ProductTable } from '@features/products/components/ProductTable';
import * as productApi from '@features/products/api/requests';

vi.mock('@features/products/api/requests', () => ({
  getProducts: vi.fn(),
}));

const mockGetProducts = vi.mocked(productApi.getProducts);

function renderTable(overrides: Partial<Parameters<typeof ProductTable>[0]> = {}) {
  const props = {
    filters: { page: 1, limit: 10 },
    onEdit: vi.fn(),
    onDelete: vi.fn(),
    onClearFilters: vi.fn(),
    onPageChange: vi.fn(),
    onPageSizeChange: vi.fn(),
    ...overrides,
  };

  return render(
    <QueryProvider>
      <ProductTable {...props} />
    </QueryProvider>,
  );
}

describe('ProductTable', () => {
  it('shows skeleton rows while loading', () => {
    mockGetProducts.mockReturnValue(new Promise(() => undefined));

    renderTable();

    expect(screen.getByText('نام محصول')).toBeInTheDocument();
    const skeletons = document.querySelectorAll('.animate-pulse');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('shows empty state when no products found', async () => {
    mockGetProducts.mockResolvedValue({
      data: [],
      total: 0,
      page: 1,
      limit: 10,
    });

    renderTable();

    expect(await screen.findByText('محصولی یافت نشد')).toBeInTheDocument();
  });

  it('shows error state with retry button', async () => {
    mockGetProducts.mockRejectedValue(new Error('خطای شبکه'));

    renderTable();

    expect(await screen.findByText('خطا در بارگذاری محصولات')).toBeInTheDocument();
    expect(screen.getByText('خطای شبکه')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'تلاش مجدد' })).toBeInTheDocument();
  });

  it('renders product rows on success', async () => {
    mockGetProducts.mockResolvedValue({
      data: [
        {
          id: '1',
          name: 'لپ‌تاپ ایسوس VivoBook',
          sku: 'EL-1001',
          category: 'الکترونیک',
          price: 28500000,
          stock: 12,
          weight: 1.8,
          status: 'active',
          createdAt: '2024-01-01T00:00:00.000Z',
          updatedAt: '2024-01-01T00:00:00.000Z',
        },
      ],
      total: 1,
      page: 1,
      limit: 10,
    });

    renderTable();

    expect(await screen.findByText('لپ‌تاپ ایسوس VivoBook')).toBeInTheDocument();
    expect(screen.getByText('EL-۱۰۰۱')).toBeInTheDocument();
  });

  it('shows page size selector with pagination info', async () => {
    mockGetProducts.mockResolvedValue({
      data: [
        {
          id: '1',
          name: 'لپ‌تاپ ایسوس VivoBook',
          sku: 'EL-1001',
          category: 'الکترونیک',
          price: 28500000,
          stock: 12,
          weight: 1.8,
          status: 'active',
          createdAt: '2024-01-01T00:00:00.000Z',
          updatedAt: '2024-01-01T00:00:00.000Z',
        },
      ],
      total: 31,
      page: 1,
      limit: 10,
    });

    const onPageSizeChange = vi.fn();
    renderTable({ onPageSizeChange });

    expect(await screen.findByText(/نمایش ۱–۱۰ از ۳۱ محصول/)).toBeInTheDocument();
    expect(screen.getByLabelText('تعداد محصول در هر صفحه')).toBeInTheDocument();
    expect(screen.getByText('در هر صفحه')).toBeInTheDocument();
  });

  it('shows skeleton rows while refetching after initial load', async () => {
    let resolveFetch!: (value: Awaited<ReturnType<typeof productApi.getProducts>>) => void;
    const pendingFetch = new Promise<Awaited<ReturnType<typeof productApi.getProducts>>>((resolve) => {
      resolveFetch = resolve;
    });

    mockGetProducts
      .mockResolvedValueOnce({
        data: [
          {
            id: '1',
            name: 'لپ‌تاپ ایسوس VivoBook',
            sku: 'EL-1001',
            category: 'الکترونیک',
            price: 28500000,
            stock: 12,
            weight: 1.8,
            status: 'active',
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z',
          },
        ],
        total: 31,
        page: 1,
        limit: 10,
      })
      .mockReturnValueOnce(pendingFetch);

    const { rerender } = renderTable({ filters: { page: 1, limit: 10, q: 'ایسوس' } });

    expect(await screen.findByText('لپ‌تاپ ایسوس VivoBook')).toBeInTheDocument();

    rerender(
      <QueryProvider>
        <ProductTable
          filters={{ page: 1, limit: 10, q: 'سامسونگ' }}
          onEdit={vi.fn()}
          onDelete={vi.fn()}
          onClearFilters={vi.fn()}
          onPageChange={vi.fn()}
          onPageSizeChange={vi.fn()}
        />
      </QueryProvider>,
    );

    expect(document.querySelectorAll('.animate-pulse').length).toBeGreaterThan(0);

    resolveFetch({
      data: [],
      total: 0,
      page: 1,
      limit: 10,
    });

    expect(await screen.findByText('محصولی یافت نشد')).toBeInTheDocument();
  });
});
