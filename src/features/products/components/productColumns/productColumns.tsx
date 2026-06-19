import { createColumnHelper, type ColumnDef } from '@tanstack/react-table';
import type { Product } from '@features/products/types/product';
import {
  ProductActionsCell,
  ProductCategoryCell,
  ProductNameCell,
  ProductPriceCell,
  ProductSkuCell,
  ProductStatusCell,
  ProductStockCell,
  ProductWeightCell,
} from './ProductColumnCells';

const columnHelper = createColumnHelper<Product>();

export interface ProductColumnActions {
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function getProductColumns({
  onEdit,
  onDelete,
}: ProductColumnActions): ColumnDef<Product>[] {
  return [
    columnHelper.accessor('name', {
      header: 'نام محصول',
      cell: (info) => <ProductNameCell value={info.getValue()} />,
    }),
    columnHelper.accessor('sku', {
      header: 'SKU',
      cell: (info) => <ProductSkuCell value={info.getValue()} />,
    }),
    columnHelper.accessor('category', {
      header: 'دسته‌بندی',
      cell: (info) => <ProductCategoryCell value={info.getValue()} />,
    }),
    columnHelper.accessor('price', {
      header: 'قیمت',
      cell: (info) => <ProductPriceCell value={info.getValue()} />,
    }),
    columnHelper.accessor('stock', {
      header: 'موجودی',
      cell: (info) => <ProductStockCell value={info.getValue()} />,
    }),
    columnHelper.accessor('weight', {
      header: 'وزن (kg)',
      cell: (info) => <ProductWeightCell value={info.getValue()} />,
    }),
    columnHelper.accessor('status', {
      header: 'وضعیت',
      cell: (info) => <ProductStatusCell value={info.getValue()} />,
    }),
    columnHelper.display({
      id: 'actions',
      header: '',
      size: 80,
      cell: ({ row }) => (
        <ProductActionsCell
          product={row.original}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ),
    }),
  ] as ColumnDef<Product>[];
}
