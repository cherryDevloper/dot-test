import { describe, expect, it } from 'vitest';
import { toPaginatedProducts, toProductsApiQueryParams } from '@features/products/api/mappers';
import type { PaginatedProductsApiResponse } from '@features/products/api/types';

describe('product api mappers', () => {
  it('maps paginated API response to domain model', () => {
    const apiResponse: PaginatedProductsApiResponse = {
      data: [
        {
          id: '1',
          name: 'تست',
          sku: 'EL-1001',
          category: 'الکترونیک',
          price: 1000,
          stock: 1,
          weight: 1,
          status: 'active',
          createdAt: '2024-01-01T00:00:00.000Z',
          updatedAt: '2024-01-01T00:00:00.000Z',
        },
      ],
      total: 1,
      page: 1,
      limit: 10,
    };

    const result = toPaginatedProducts(apiResponse);

    expect(result.data[0].name).toBe('تست');
    expect(result.total).toBe(1);
  });

  it('maps filter params to API query params', () => {
    expect(
      toProductsApiQueryParams({
        q: 'سامسونگ',
        status: 'active',
        categories: ['الکترونیک', 'کتاب'],
        page: 2,
        limit: 25,
      }),
    ).toEqual({
      q: 'سامسونگ',
      status: 'active',
      category: 'الکترونیک,کتاب',
      page: 2,
      limit: 25,
    });
  });
});
