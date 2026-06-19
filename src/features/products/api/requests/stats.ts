import { apiClient } from '@lib/api';
import type { ProductStats } from '@features/products/types/product';
import { toProductStats } from '../mappers';
import type { ProductStatsApi } from '../types';

export async function getProductStats(): Promise<ProductStats> {
  const { data } = await apiClient.get<ProductStatsApi>('/products/stats');
  return toProductStats(data);
}
