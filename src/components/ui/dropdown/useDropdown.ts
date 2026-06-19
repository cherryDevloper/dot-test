import { usePopoverPanel } from '@components/hooks';

export function useDropdown() {
  return usePopoverPanel({ closeOnEscape: true });
}
