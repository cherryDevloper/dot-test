import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from '@tanstack/react-table';
import { TableRowSkeleton } from '@components/ui';
import '../types';

interface TableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  isLoading?: boolean;
  loadingRowCount?: number;
  getRowId?: (row: TData) => string;
  className?: string;
}

export function Table<TData>({
  data,
  columns,
  isLoading = false,
  loadingRowCount = 8,
  getRowId,
  className = '',
}: TableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getRowId,
  });

  const columnCount = columns.length;

  return (
    <div className={`min-h-0 flex-1 overflow-x-auto ${className}`}>
      <table className="w-full min-w-[48rem] text-sm">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr
              key={headerGroup.id}
              className="border-b border-[var(--color-border-tertiary)] bg-[var(--color-background-secondary)]"
            >
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className={`whitespace-nowrap px-4 py-3 text-start text-sm font-medium text-[var(--color-text-secondary)] ${
                    header.column.columnDef.meta?.headerClassName ?? ''
                  }`}
                  style={{ width: header.getSize() !== 150 ? header.getSize() : undefined }}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {isLoading
            ? Array.from({ length: loadingRowCount }).map((_, i) => (
                <TableRowSkeleton key={i} columnCount={columnCount} />
              ))
            : table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-[var(--color-border-tertiary)] transition-colors hover:bg-[var(--color-background-secondary)]"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className={`px-4 py-3 ${cell.column.columnDef.meta?.cellClassName ?? ''}`}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
