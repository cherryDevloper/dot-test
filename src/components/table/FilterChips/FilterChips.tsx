import { IconX } from '@tabler/icons-react';
import type { FilterChip } from './types';

interface FilterChipsProps {
  chips: FilterChip[];
  label?: string;
  className?: string;
}

export function FilterChips({
  chips,
  label = 'فیلترهای فعال:',
  className = '',
}: FilterChipsProps) {
  if (chips.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="text-xs text-[var(--color-text-tertiary)]">{label}</span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          className="filter-chip"
        >
          {chip.label}
          <IconX size={12} />
        </button>
      ))}
    </div>
  );
}
