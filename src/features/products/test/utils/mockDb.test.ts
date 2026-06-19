import { describe, expect, it, vi } from 'vitest';
import {
  checkSkuUnique,
  createProduct,
  deleteProduct,
  getProducts,
  MOCK_PRODUCT_COUNT,
  resetMockDb,
} from '@features/products/utils/mockDb';

describe('mockDb', () => {
  beforeEach(() => {
    resetMockDb();
  });

  it('returns paginated products', () => {
    const result = getProducts({ page: 1, limit: 10 });

    expect(result.data).toHaveLength(10);
    expect(result.total).toBe(MOCK_PRODUCT_COUNT);
    expect(result.page).toBe(1);
    expect(result.limit).toBe(10);
  });

  it('filters products by search query', () => {
    const result = getProducts({ q: 'EL-1001', page: 1, limit: 10 });

    expect(result.data).toHaveLength(1);
    expect(result.data[0].sku).toBe('EL-1001');
  });

  it('filters products when search uses Persian digits in SKU', () => {
    const result = getProducts({ q: 'EL-۱۰۰۲', page: 1, limit: 10 });

    expect(result.data).toHaveLength(1);
    expect(result.data[0].sku).toBe('EL-1002');
  });

  it('filters products by price range', () => {
    const result = getProducts({ minPrice: 10_000_000, maxPrice: 20_000_000, page: 1, limit: 250 });

    expect(result.data.length).toBeGreaterThan(0);
    expect(result.data.every((p) => p.price >= 10_000_000 && p.price <= 20_000_000)).toBe(true);
  });

  it('filters products by weight range', () => {
    const result = getProducts({ minWeight: 1, maxWeight: 2, page: 1, limit: 250 });

    expect(result.data.length).toBeGreaterThan(0);
    expect(result.data.every((p) => p.weight >= 1 && p.weight <= 2)).toBe(true);
  });

  it('filters products by category', () => {
    const full = getProducts({ categories: ['ورزشی'], page: 1, limit: MOCK_PRODUCT_COUNT });

    expect(full.total).toBeGreaterThan(0);
    expect(full.data.every((p) => p.category === 'ورزشی')).toBe(true);

    const page = getProducts({ categories: ['ورزشی'], page: 1, limit: 10 });

    expect(page.data).toHaveLength(Math.min(10, full.total));
    expect(page.data.every((p) => p.category === 'ورزشی')).toBe(true);
    expect(page.total).toBe(full.total);
  });

  it('filters products by multiple categories', () => {
    const result = getProducts({ categories: ['پوشاک', 'کتاب'], page: 1, limit: 10 });

    expect(result.data.length).toBeGreaterThan(0);
    expect(result.data.every((p) => p.category === 'پوشاک' || p.category === 'کتاب')).toBe(true);
  });

  it('creates and deletes a product', () => {
    const created = createProduct({
      name: 'محصول جدید',
      sku: 'TS-0001',
      category: 'کتاب',
      price: 100000,
      stock: 1,
      weight: 0.5,
      status: 'draft',
    });
    expect(created.id).toBeDefined();

    deleteProduct(created.id);

    const list = getProducts({ q: 'TS-0001' });
    expect(list.data).toHaveLength(0);
  });

  it('checks SKU uniqueness', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const result = checkSkuUnique('EL-1001');

    expect(result.isUnique).toBe(false);
  });

  it('reports unique SKU as available', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const result = checkSkuUnique('ZZ-9999');

    expect(result.isUnique).toBe(true);
  });

  it('throws simulated server error randomly', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.1);

    expect(() => checkSkuUnique('ZZ-9999')).toThrow('خطای سرور');
  });

  it('does not simulate server error when re-checking unchanged SKU on edit', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.1);

    const product = getProducts({ q: 'EL-1001' }).data[0]!;

    expect(() => checkSkuUnique(product.sku, product.id)).not.toThrow();
    expect(checkSkuUnique(product.sku, product.id)).toEqual({ isUnique: true });
  });
});
