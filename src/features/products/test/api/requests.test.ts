import { describe, expect, it, vi } from 'vitest';
import { checkSkuUnique, getProducts } from '@features/products/api/requests';
import { MOCK_PRODUCT_COUNT } from '@features/products/utils/mockDb';

describe('product requests (MSW)', () => {
  it('fetches products through the API', async () => {
    const result = await getProducts({ page: 1, limit: 10 });

    expect(result.data).toHaveLength(10);
    expect(result.total).toBe(MOCK_PRODUCT_COUNT);
  });

  it('checks SKU uniqueness through the API', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const result = await checkSkuUnique('EL-1001');

    expect(result.isUnique).toBe(false);
  });
});
