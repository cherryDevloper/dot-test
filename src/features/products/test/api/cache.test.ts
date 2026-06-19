import { describe, expect, it } from 'vitest';
import { productMatchesFilters } from '@features/products/api/cache';

describe('productMatchesFilters', () => {
  const product = {
    name: 'لپ‌تاپ ایسوس',
    sku: 'EL-1001',
    category: 'الکترونیک' as const,
    status: 'active' as const,
  };

  it('matches when no filters are set', () => {
    expect(productMatchesFilters(product, {})).toBe(true);
  });

  it('matches search query against name and sku', () => {
    expect(productMatchesFilters(product, { q: 'ایسوس' })).toBe(true);
    expect(productMatchesFilters(product, { q: 'el-1001' })).toBe(true);
    expect(productMatchesFilters(product, { q: 'EL-۱۰۰۱' })).toBe(true);
    expect(productMatchesFilters(product, { q: 'سامسونگ' })).toBe(false);
  });

  it('matches status and category filters', () => {
    expect(productMatchesFilters(product, { status: 'active' })).toBe(true);
    expect(productMatchesFilters(product, { status: 'draft' })).toBe(false);
    expect(productMatchesFilters(product, { categories: ['الکترونیک'] })).toBe(true);
    expect(productMatchesFilters(product, { categories: ['کتاب'] })).toBe(false);
  });
});
