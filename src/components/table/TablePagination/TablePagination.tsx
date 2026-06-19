import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { formatPersianNumber } from '@lib/persian';
import { Dropdown, IconButton } from '@components/ui';
import { PageInput } from './PageInput';
import type { TablePaginationProps } from './types';
import { useTablePagination } from './useTablePagination';

export function TablePagination({
  currentPage,
  totalPages,
  total,
  pageSize,
  pageSizeOptions,
  onPageChange,
  onPageSizeChange,
  itemLabel = 'مورد',
  pageSizeAriaLabel = 'تعداد در هر صفحه',
  showPageInput = false,
}: TablePaginationProps) {
  const { isEmpty, showPageButtons, start, end, pages, sizeOptions } = useTablePagination({
    currentPage,
    totalPages,
    total,
    pageSize,
    pageSizeOptions,
  });

  if (isEmpty) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-tertiary)] px-5 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="text-sm text-[var(--color-text-secondary)] tabular-nums">
          نمایش {formatPersianNumber(start)}–{formatPersianNumber(end)} از{' '}
          {formatPersianNumber(total)} {itemLabel}
        </div>
        <label className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
          <span className="whitespace-nowrap">در هر صفحه</span>
          <Dropdown
            value={String(pageSize)}
            onChange={(value) => onPageSizeChange(Number(value))}
            options={sizeOptions}
            placeholder={formatPersianNumber(pageSize)}
            className="min-w-[5.5rem]"
            aria-label={pageSizeAriaLabel}
            placement="top"
          />
        </label>
      </div>
      {showPageButtons && (
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1">
            <IconButton
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              aria-label="صفحه قبل"
            >
              <IconChevronRight size={14} />
            </IconButton>
            {pages.map((page, index) =>
              page === 'ellipsis' ? (
                <span key={`ellipsis-${index}`} className="px-1 text-[var(--color-text-tertiary)]">
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  type="button"
                  onClick={() => onPageChange(page)}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-[var(--border-radius-md)] border text-sm transition-colors ${
                    page === currentPage
                      ? 'border-[var(--color-brand)] bg-[var(--color-brand)] text-white'
                      : 'border-[var(--color-border-tertiary)] bg-transparent hover:bg-[var(--color-background-secondary)]'
                  }`}
                >
                  {formatPersianNumber(page)}
                </button>
              ),
            )}
            <IconButton
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              aria-label="صفحه بعد"
            >
              <IconChevronLeft size={14} />
            </IconButton>
          </div>
          {showPageInput && (
            <PageInput
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={onPageChange}
            />
          )}
        </div>
      )}
    </div>
  );
}
