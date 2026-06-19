import { describe, expect, it } from 'vitest';
import { productFormSchema } from '@features/products/schemas/productSchema';

describe('productFormSchema', () => {
  const validBase = {
    name: 'لپ‌تاپ تست',
    sku: 'EL-9999',
    category: 'پوشاک' as const,
    price: 1000000,
    stock: 5,
    weight: 0,
    status: 'active' as const,
  };

  it('accepts valid product data', () => {
    const result = productFormSchema.safeParse(validBase);
    expect(result.success).toBe(true);
  });

  it('rejects name shorter than 2 characters', () => {
    const result = productFormSchema.safeParse({ ...validBase, name: 'ا' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid SKU pattern', () => {
    const result = productFormSchema.safeParse({ ...validBase, sku: 'invalid' });
    expect(result.success).toBe(false);
  });

  it('transforms SKU to uppercase', () => {
    const result = productFormSchema.safeParse({ ...validBase, sku: 'el-9999' });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.sku).toBe('EL-9999');
    }
  });

  it('rejects price <= 0', () => {
    const result = productFormSchema.safeParse({ ...validBase, price: 0 });
    expect(result.success).toBe(false);
  });

  it('rejects negative stock', () => {
    const result = productFormSchema.safeParse({ ...validBase, stock: -1 });
    expect(result.success).toBe(false);
  });

  it('requires weight > 0 for electronics category', () => {
    const result = productFormSchema.safeParse({
      ...validBase,
      category: 'الکترونیک',
      weight: 0,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const weightIssue = result.error.issues.find((i) => i.path.includes('weight'));
      expect(weightIssue).toBeDefined();
    }
  });

  it('accepts electronics with positive weight', () => {
    const result = productFormSchema.safeParse({
      ...validBase,
      category: 'الکترونیک',
      weight: 1.5,
    });
    expect(result.success).toBe(true);
  });
});
