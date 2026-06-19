import { describe, expect, it } from 'vitest';
import { isWeightRequiredForCategory } from '@features/products/utils/categoryRules';

describe('isWeightRequiredForCategory', () => {
  it('requires weight only for electronics', () => {
    expect(isWeightRequiredForCategory('الکترونیک')).toBe(true);
    expect(isWeightRequiredForCategory('پوشاک')).toBe(false);
    expect(isWeightRequiredForCategory('کتاب')).toBe(false);
  });
});
