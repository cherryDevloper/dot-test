import { useCallback, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import { formatPersianInputLive, formatPersianNumber, parsePersianNumber } from '@lib/persian';

interface UsePageInputParams {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function usePageInput({ currentPage, totalPages, onPageChange }: UsePageInputParams) {
  const [editingValue, setEditingValue] = useState<string | null>(null);
  const value = editingValue ?? formatPersianNumber(currentPage);

  const commit = useCallback(() => {
    const parsed = parsePersianNumber(value, false);
    const page = Math.min(totalPages, Math.max(1, parsed || currentPage));

    setEditingValue(null);

    if (page !== currentPage) {
      onPageChange(page);
    }
  }, [value, currentPage, totalPages, onPageChange]);

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEditingValue(formatPersianInputLive(event.target.value, { allowDecimal: false }));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      commit();
    }
  };

  return { value, onChange, onBlur: commit, onKeyDown };
}
