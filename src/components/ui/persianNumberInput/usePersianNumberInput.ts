import { useState } from 'react';
import { formatPersianInputLive, formatPersianNumber, parsePersianNumber } from '@lib/persian';

interface UsePersianNumberInputOptions {
  value: number;
  onChange: (value: number) => void;
  allowDecimal?: boolean;
  decimals?: number;
}

function formatValue(num: number, allowDecimal: boolean, decimals: number): string {
  if (!num) return '';
  return formatPersianNumber(num, { decimals: allowDecimal ? decimals : 0 });
}

export function usePersianNumberInput({
  value,
  onChange,
  allowDecimal = false,
  decimals = 0,
}: UsePersianNumberInputOptions) {
  const [editingRaw, setEditingRaw] = useState<string | null>(null);
  const display = editingRaw ?? formatValue(value, allowDecimal, decimals);

  const handleChange = (raw: string) => {
    if (!raw.trim()) {
      setEditingRaw('');
      onChange(0);
      return;
    }

    const parsed = parsePersianNumber(raw, allowDecimal);
    const formatted = formatPersianInputLive(raw, {
      allowDecimal,
      maxDecimals: decimals,
    });

    setEditingRaw(formatted);
    onChange(parsed);
  };

  const handleBlur = (onBlur?: () => void) => {
    setEditingRaw(null);
    onBlur?.();
  };

  return { display, handleChange, handleBlur };
}
