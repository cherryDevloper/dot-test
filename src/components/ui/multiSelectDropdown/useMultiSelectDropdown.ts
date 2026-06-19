import { useMemo } from 'react';
import { formatPersianNumber } from '@lib/persian';
import { usePopoverPanel } from '@components/hooks';
import type { MultiSelectOption } from './types';

interface UseMultiSelectDropdownOptions<T extends string> {
  values: T[];
  onChange: (values: T[]) => void;
  options: MultiSelectOption<T>[];
  placeholder: string;
}

export function useMultiSelectDropdown<T extends string>({
  values,
  onChange,
  options,
  placeholder,
}: UseMultiSelectDropdownOptions<T>) {
  const panel = usePopoverPanel({ closeOnEscape: true });

  const toggleValue = (value: T) => {
    if (values.includes(value)) {
      onChange(values.filter((v) => v !== value));
    } else {
      onChange([...values, value]);
    }
  };

  const displayLabel = useMemo(() => {
    if (values.length === 0) return placeholder;
    if (values.length === 1) {
      return options.find((o) => o.value === values[0])?.label ?? placeholder;
    }
    return `${formatPersianNumber(values.length)} دسته انتخاب شده`;
  }, [values, options, placeholder]);

  return {
    ...panel,
    values,
    onChange,
    options,
    toggleValue,
    displayLabel,
  };
}
