import { formatPersianNumber } from '@lib/persian';
import { getPaginationRange } from '../utils/getPaginationRange';
import type { TablePaginationProps } from './types';

type UseTablePaginationParams = Pick<
  TablePaginationProps,
  'currentPage' | 'totalPages' | 'total' | 'pageSize' | 'pageSizeOptions'
>;

export function useTablePagination({
  currentPage,
  totalPages,
  total,
  pageSize,
  pageSizeOptions,
}: UseTablePaginationParams) {
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, total);
  const pages = getPaginationRange(currentPage, totalPages);

  const sizeOptions = pageSizeOptions.map((size) => ({
    value: String(size),
    label: formatPersianNumber(size),
  }));

  return {
    isEmpty: total === 0,
    showPageButtons: totalPages > 1,
    start,
    end,
    pages,
    sizeOptions,
  };
}
