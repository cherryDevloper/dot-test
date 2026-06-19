import { usePersianNumberInput } from './usePersianNumberInput';

interface PersianNumberInputProps {
  id?: string;
  value: number;
  onChange: (value: number) => void;
  onBlur?: () => void;
  placeholder?: string;
  allowDecimal?: boolean;
  decimals?: number;
  className?: string;
  error?: boolean;
}

export function PersianNumberInput({
  id,
  value,
  onChange,
  onBlur,
  placeholder = '۰',
  allowDecimal = false,
  decimals = 0,
  className = '',
  error = false,
}: PersianNumberInputProps) {
  const { display, handleChange, handleBlur } = usePersianNumberInput({
    value,
    onChange,
    allowDecimal,
    decimals,
  });

  return (
    <input
      id={id}
      type="text"
      dir="ltr"
      lang="fa"
      inputMode={allowDecimal ? 'decimal' : 'numeric'}
      autoComplete="off"
      placeholder={placeholder}
      value={display}
      onChange={(e) => handleChange(e.target.value)}
      onBlur={() => handleBlur(onBlur)}
      className={`form-input tabular-nums text-end ${error ? 'form-input-error' : ''} ${className}`}
    />
  );
}
