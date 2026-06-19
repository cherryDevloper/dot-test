import { describe, expect, it } from 'vitest';
import { toExportFilters } from '@features/products/utils/fetchAllFilteredProducts';

describe('toExportFilters', () => {
  it('removes pagination while keeping filter fields', () => {
    expect(
      toExportFilters({
        q: 'ایسوس',
        status: 'active',
        categories: ['الکترونیک'],
        minPrice: 1_000_000,
        maxWeight: 5,
        page: 4,
        limit: 25,
      }),
    ).toEqual({
      q: 'ایسوس',
      status: 'active',
      categories: ['الکترونیک'],
      minPrice: 1_000_000,
      maxWeight: 5,
    });
  });
});
