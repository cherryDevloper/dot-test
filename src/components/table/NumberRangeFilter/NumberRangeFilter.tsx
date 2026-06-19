import { useState } from 'react';
import { IconChevronDown } from '@tabler/icons-react';
import { usePopoverPanel } from '@components/hooks';
import { PersianNumberInput, Button } from '@components/ui';
import { normalizeNumberRange } from '@features/products/utils/filterParams';

interface NumberRangeFilterProps {
  placeholder: string;
  min?: number;
  max?: number;
  onChange: (range: { min?: number; max?: number }) => void;
  allowDecimal?: boolean;
  decimals?: number;
  minAriaLabel: string;
  maxAriaLabel: string;
  formatSummary: (min?: number, max?: number) => string;
  className?: string;
}

export function NumberRangeFilter({
  placeholder,
  min,
  max,
  onChange,
  allowDecimal = false,
  decimals = 0,
  minAriaLabel,
  maxAriaLabel,
  formatSummary,
  className = '',
}: NumberRangeFilterProps) {
  const { open, toggle, close, containerRef, listboxId } = usePopoverPanel();
  const [localMin, setLocalMin] = useState(min ?? 0);
  const [localMax, setLocalMax] = useState(max ?? 0);

  const isActive = min != null || max != null;
  const triggerLabel = isActive ? formatSummary(min, max) : placeholder;

  const handleToggle = () => {
    if (!open) {
      setLocalMin(min ?? 0);
      setLocalMax(max ?? 0);
    }
    toggle();
  };

  const apply = () => {
    onChange(
      normalizeNumberRange(
        localMin > 0 ? localMin : undefined,
        localMax > 0 ? localMax : undefined,
      ),
    );
    close();
  };

  const clear = () => {
    setLocalMin(0);
    setLocalMax(0);
    onChange({});
    close();
  };

  return (
    <div ref={containerRef} className={`relative min-w-0 ${className}`}>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={handleToggle}
        className={`filter-select flex w-full items-center justify-between gap-2 text-start transition-colors ${
          open ? 'border-[var(--color-brand)] ring-2 ring-[var(--color-brand)]/20' : ''
        } ${isActive ? 'border-[var(--color-brand)]/40' : ''}`}
      >
        <span
          className={`truncate ${
            isActive ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-tertiary)]'
          }`}
        >
          {triggerLabel}
        </span>
        <IconChevronDown
          size={14}
          className={`shrink-0 text-[var(--color-text-tertiary)] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          id={listboxId}
          role="dialog"
          aria-label={placeholder}
          className="absolute start-0 top-[calc(100%+4px)] z-30 w-[min(100vw-2rem,16rem)] rounded-[var(--border-radius-md)] border border-[var(--color-border-secondary)] bg-[var(--color-background-primary)] p-3 shadow-lg"
        >
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs text-[var(--color-text-tertiary)]">از</label>
              <PersianNumberInput
                value={localMin}
                onChange={setLocalMin}
                allowDecimal={allowDecimal}
                decimals={decimals}
                placeholder="—"
                aria-label={minAriaLabel}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[var(--color-text-tertiary)]">تا</label>
              <PersianNumberInput
                value={localMax}
                onChange={setLocalMax}
                allowDecimal={allowDecimal}
                decimals={decimals}
                placeholder="—"
                aria-label={maxAriaLabel}
              />
            </div>
          </div>

          <div className="mt-3 flex items-center justify-end gap-2">
            <Button variant="ghost" onClick={clear} className="!px-3 !py-1.5 text-sm">
              پاک کردن
            </Button>
            <Button onClick={apply} className="!px-3 !py-1.5 text-sm">
              اعمال
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
