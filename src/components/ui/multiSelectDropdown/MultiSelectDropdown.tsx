import { IconCheck, IconChevronDown } from '@tabler/icons-react';
import { useMultiSelectDropdown } from './useMultiSelectDropdown';
import type { MultiSelectOption } from './types';

interface MultiSelectDropdownProps<T extends string = string> {
  values: T[];
  onChange: (values: T[]) => void;
  options: MultiSelectOption<T>[];
  placeholder: string;
  className?: string;
}

export function MultiSelectDropdown<T extends string = string>({
  values,
  onChange,
  options,
  placeholder,
  className = '',
}: MultiSelectDropdownProps<T>) {
  const {
    open,
    toggle,
    containerRef,
    listboxId,
    toggleValue,
    displayLabel,
  } = useMultiSelectDropdown({ values, onChange, options, placeholder });

  return (
    <div ref={containerRef} className={`relative w-full sm:min-w-[170px] sm:w-auto ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={toggle}
        className={`filter-select flex w-full items-center justify-between gap-2 text-start transition-colors ${
          open ? 'border-[var(--color-brand)] ring-2 ring-[var(--color-brand)]/20' : ''
        } ${values.length > 0 ? 'border-[var(--color-brand)]/40' : ''}`}
      >
        <span
          className={
            values.length > 0
              ? 'truncate text-[var(--color-text-primary)]'
              : 'text-[var(--color-text-tertiary)]'
          }
        >
          {displayLabel}
        </span>
        <IconChevronDown
          size={14}
          className={`shrink-0 text-[var(--color-text-tertiary)] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-multiselectable="true"
          className="absolute start-0 top-[calc(100%+4px)] z-30 max-h-56 w-full min-w-[200px] overflow-auto rounded-[var(--border-radius-md)] border border-[var(--color-border-secondary)] bg-[var(--color-background-primary)] py-1 shadow-lg"
        >
          <li role="option" aria-selected={values.length === 0}>
            <button
              type="button"
              className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 text-start text-sm transition-colors hover:bg-[var(--color-background-secondary)] ${
                values.length === 0
                  ? 'dropdown-item-selected font-medium'
                  : 'text-[var(--color-text-primary)]'
              }`}
              onClick={() => onChange([])}
            >
              <span>همه دسته‌بندی‌ها</span>
              {values.length === 0 && <IconCheck size={14} className="text-[var(--color-brand)]" />}
            </button>
          </li>
          {options.map((option) => {
            const isSelected = values.includes(option.value);
            return (
              <li key={option.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 text-start text-sm transition-colors hover:bg-[var(--color-background-secondary)] ${
                    isSelected
                      ? 'dropdown-item-selected font-medium'
                      : 'text-[var(--color-text-primary)]'
                  }`}
                  onClick={() => toggleValue(option.value)}
                >
                  <span>{option.label}</span>
                  {isSelected && <IconCheck size={14} className="text-[var(--color-brand)]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
