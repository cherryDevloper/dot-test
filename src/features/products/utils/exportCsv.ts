import type { Product } from '@features/products/types/product';
import { STATUS_LABELS } from '@features/products/types/product';

function escapeCsv(value: string | number): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Downloads the given products as a UTF-8 CSV file.
 */
export function exportProductsToCsv(products: Product[], filename = 'products.csv'): void {
  const headers = ['نام محصول', 'SKU', 'دسته‌بندی', 'قیمت', 'موجودی', 'وزن', 'وضعیت'];
  const rows = products.map((p) => [
    escapeCsv(p.name),
    escapeCsv(p.sku),
    escapeCsv(p.category),
    escapeCsv(p.price),
    escapeCsv(p.stock),
    escapeCsv(p.weight),
    escapeCsv(STATUS_LABELS[p.status]),
  ]);

  const bom = '\uFEFF';
  const csv = bom + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
