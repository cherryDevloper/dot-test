import type { Product, ProductStatus } from '@features/products/types/product';
import { STATUS_LABELS } from '@features/products/types/product';
import { formatNumber, formatPrice, formatSku } from '@features/products/utils/formatters';
import { TableActions } from '@components/table';

const statusBadgeClass: Record<ProductStatus, string> = {
  active: 'badge-active',
  draft: 'badge-draft',
  inactive: 'badge-inactive',
};

export function ProductNameCell({ value }: { value: string }) {
  return <span className="text-sm font-medium">{value}</span>;
}

export function ProductRowIndexCell({ value }: { value: number }) {
  return (
    <span className="text-sm tabular-nums text-[var(--color-text-tertiary)]">
      {formatNumber(value)}
    </span>
  );
}

export function ProductSkuCell({ value }: { value: string }) {
  return (
    <span className=" text-sm text-[var(--color-text-secondary)]" dir="ltr">
      {formatSku(value)}
    </span>
  );
}

export function ProductCategoryCell({ value }: { value: string }) {
  return <span className="cat-badge">{value}</span>;
}

export function ProductPriceCell({ value }: { value: number }) {
  return <span className="text-sm">{formatPrice(value)}</span>;
}

export function ProductStockCell({ value }: { value: number }) {
  return <span className="text-sm tabular-nums">{formatNumber(value)}</span>;
}

export function ProductWeightCell({ value }: { value: number }) {
  return (
    <span className="text-sm tabular-nums">{formatNumber(value, value % 1 === 0 ? 0 : 1)}</span>
  );
}

export function ProductStatusCell({ value }: { value: ProductStatus }) {
  return <span className={statusBadgeClass[value]}>{STATUS_LABELS[value]}</span>;
}

interface ProductActionsCellProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductActionsCell({ product, onEdit, onDelete }: ProductActionsCellProps) {
  return <TableActions onEdit={() => onEdit(product)} onDelete={() => onDelete(product)} />;
}
