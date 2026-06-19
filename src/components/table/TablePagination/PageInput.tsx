import { formatPersianNumber } from '@lib/persian';
import { usePageInput } from './usePageInput';

interface PageInputProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function PageInput({ currentPage, totalPages, onPageChange }: PageInputProps) {
  const { value, onChange, onBlur, onKeyDown } = usePageInput({
    currentPage,
    totalPages,
    onPageChange,
  });

  return (
    <div className="flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)]">
      <span className="whitespace-nowrap">صفحه</span>
      <input
        type="text"
        inputMode="numeric"
        dir="ltr"
        lang="fa"
        autoComplete="off"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        aria-label="شماره صفحه"
        className="inline-flex h-8 w-12 rounded-[var(--border-radius-md)] border border-[var(--color-border-tertiary)] bg-transparent px-1 text-center text-sm tabular-nums text-[var(--color-text-primary)] transition-colors focus:border-[var(--color-brand)] focus:outline-none"
      />
      <span className="tabular-nums whitespace-nowrap">از {formatPersianNumber(totalPages)}</span>
    </div>
  );
}
