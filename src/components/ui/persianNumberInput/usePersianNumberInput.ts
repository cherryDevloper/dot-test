import { useEffect, useState } from 'react';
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
  const [display, setDisplay] = useState(() => formatValue(value, allowDecimal, decimals));

  useEffect(() => {
    setDisplay((current) => {
      const parsedCurrent = parsePersianNumber(current, allowDecimal);
      if (parsedCurrent === value) return current;
      return formatValue(value, allowDecimal, decimals);
    });
  }, [value, allowDecimal, decimals]);

  const handleChange = (raw: string) => {
    if (!raw.trim()) {
      setDisplay('');
      onChange(0);
      return;
    }

    const parsed = parsePersianNumber(raw, allowDecimal);
    const formatted = formatPersianInputLive(raw, {
      allowDecimal,
      maxDecimals: decimals,
    });

    setDisplay(formatted);
    onChange(parsed);
  };

  const handleBlur = (onBlur?: () => void) => {
    setDisplay(formatValue(value, allowDecimal, decimals));
    onBlur?.();
  };

  return { display, handleChange, handleBlur };
}
