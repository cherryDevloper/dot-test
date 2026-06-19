import type { ProductCategory } from '@features/products/types/product';

export const WEIGHT_REQUIRED_CATEGORY = 'الکترونیک' as const satisfies ProductCategory;

export function isWeightRequiredForCategory(category: ProductCategory): boolean {
  return category === WEIGHT_REQUIRED_CATEGORY;
}
