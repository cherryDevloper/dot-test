import { IconCheck, IconChevronDown } from '@tabler/icons-react';
import { useDropdown } from './useDropdown';
import type { DropdownOption } from './types';

interface DropdownProps<T extends string = string> {
  value: T;
  onChange: (value: T) => void;
  options: DropdownOption<T>[];
  placeholder: string;
  className?: string;
  disabled?: boolean;
  'aria-label'?: string;
  placement?: 'top' | 'bottom';
}

export function Dropdown<T extends string = string>({
  value,
  onChange,
  options,
  placeholder,
  className = '',
  disabled = false,
  'aria-label': ariaLabel,
  placement = 'bottom',
}: DropdownProps<T>) {
  const { open, toggle, close, containerRef, listboxId } = useDropdown();
  const selected = options.find((o) => o.value === value);

  return (
    <div ref={containerRef} className={`relative min-w-0 ${className}`}>
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        onClick={toggle}
        className={`filter-select flex w-full items-center justify-between gap-2 text-start transition-colors ${
          open ? 'border-[var(--color-brand)] ring-2 ring-[var(--color-brand)]/20' : ''
        } disabled:cursor-not-allowed disabled:opacity-60`}
      >
        <span
          className={
            selected ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-tertiary)]'
          }
        >
          {selected?.label ?? placeholder}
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
          className={`absolute start-0 z-30 max-h-56 w-full overflow-auto rounded-[var(--border-radius-md)] border border-[var(--color-border-secondary)] bg-[var(--color-background-primary)] py-1 shadow-lg ${
            placement === 'top' ? 'bottom-[calc(100%+4px)]' : 'top-[calc(100%+4px)]'
          }`}
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 text-start text-sm transition-colors hover:bg-[var(--color-background-secondary)] ${
                    isSelected
                      ? 'dropdown-item-selected font-medium'
                      : 'text-[var(--color-text-primary)]'
                  }`}
                  onClick={() => {
                    onChange(option.value);
                    close();
                  }}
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
