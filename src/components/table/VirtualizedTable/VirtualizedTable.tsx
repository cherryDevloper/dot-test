import { useRef } from 'react';
import { flexRender, getCoreRowModel, useReactTable, type ColumnDef } from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import '../types';

const ROW_HEIGHT_PX = 49;
const DEFAULT_MAX_HEIGHT_PX = 560;
const TABLE_MIN_WIDTH_PX = 768;

function getColumnFlex(columnId: string, size: number) {
  if (columnId === 'actions') return '0 0 80px';
  if (columnId === 'rowIndex') return '0 0 56px';
  if (size !== 150) return `1 1 ${size}px`;
  return '1 1 0';
}

interface VirtualizedTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  getRowId?: (row: TData) => string;
  className?: string;
  maxHeight?: number;
}

export function VirtualizedTable<TData>({
  data,
  columns,
  getRowId,
  className = '',
  maxHeight = DEFAULT_MAX_HEIGHT_PX,
}: VirtualizedTableProps<TData>) {
  const tableContainerRef = useRef<HTMLDivElement>(null);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getRowId,
  });

  const { rows } = table.getRowModel();

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => ROW_HEIGHT_PX,
    overscan: 8,
  });

  const virtualRows = rowVirtualizer.getVirtualItems();

  return (
    <div
      ref={tableContainerRef}
      className={`min-h-[min(50vh,20rem)] overflow-auto ${className}`}
      style={{ maxHeight }}
    >
      <table
        className="w-full text-sm"
        style={{ display: 'grid', minWidth: TABLE_MIN_WIDTH_PX }}
      >
        <thead className="sticky top-0 z-10 bg-[var(--color-background-secondary)]">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr
              key={headerGroup.id}
              className="flex w-full border-b border-[var(--color-border-tertiary)]"
            >
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className={`whitespace-nowrap px-4 py-3 text-start text-sm font-medium text-[var(--color-text-secondary)] ${
                    header.column.columnDef.meta?.headerClassName ?? ''
                  }`}
                  style={{ flex: getColumnFlex(header.column.id, header.getSize()) }}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="relative grid" style={{ height: `${rowVirtualizer.getTotalSize()}px` }}>
          {virtualRows.map((virtualRow) => {
            const row = rows[virtualRow.index];
            return (
              <tr
                key={row.id}
                data-index={virtualRow.index}
                ref={rowVirtualizer.measureElement}
                className="absolute flex w-full border-b border-[var(--color-border-tertiary)] transition-colors hover:bg-[var(--color-background-secondary)]"
                style={{ transform: `translateY(${virtualRow.start}px)` }}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={`px-4 py-3 ${cell.column.columnDef.meta?.cellClassName ?? ''}`}
                    style={{ flex: getColumnFlex(cell.column.id, cell.column.getSize()) }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
