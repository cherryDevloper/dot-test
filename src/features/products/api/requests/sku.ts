import { apiClient } from '@lib/api';
import { toSkuCheckResult } from '../mappers';
import type { SkuCheckApiResponse } from '../types';

export async function checkSkuUnique(
  sku: string,
  excludeId?: string,
): Promise<{ isUnique: boolean }> {
  const { data } = await apiClient.get<SkuCheckApiResponse>('/products/sku/check', {
    params: {
      sku,
      ...(excludeId ? { excludeId } : {}),
    },
  });
  return toSkuCheckResult(data);
}
