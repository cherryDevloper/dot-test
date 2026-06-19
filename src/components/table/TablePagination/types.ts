export interface TablePaginationProps {
  currentPage: number;
  totalPages: number;
  total: number;
  pageSize: number;
  pageSizeOptions: readonly number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  itemLabel?: string;
  pageSizeAriaLabel?: string;
  /** Jump to a page by typing its number (Enter or blur to apply). */
  showPageInput?: boolean;
}
