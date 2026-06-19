import { IconSearch } from '@tabler/icons-react';

interface TableSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  'aria-label'?: string;
}

export function TableSearch({
  value,
  onChange,
  placeholder = 'جستجو...',
  className = '',
  inputClassName = 'search-input',
  'aria-label': ariaLabel,
}: TableSearchProps) {
  return (
    <div className={`relative min-w-0 flex-1 ${className}`}>
      <IconSearch
        size={15}
        className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)]"
        aria-hidden="true"
      />
      <input
        type="text"
        dir="rtl"
        lang="fa"
        className={inputClassName}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
      />
    </div>
  );
}
