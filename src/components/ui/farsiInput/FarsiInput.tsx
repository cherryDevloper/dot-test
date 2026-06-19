import { forwardRef, type InputHTMLAttributes } from 'react';

type FarsiInputProps = InputHTMLAttributes<HTMLInputElement>;

export const FarsiInput = forwardRef<HTMLInputElement, FarsiInputProps>(
  ({ className = '', ...props }, ref) => (
    <input
      ref={ref}
      dir="rtl"
      lang="fa"
      inputMode="text"
      autoComplete="off"
      spellCheck={false}
      className={`form-input ${className}`}
      {...props}
    />
  ),
);

FarsiInput.displayName = 'FarsiInput';
