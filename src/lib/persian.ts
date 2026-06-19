const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/**
 * Converts Western/Arabic-Indic digits to Persian digits.
 */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

/**
 * Normalizes Persian/Arabic-Indic digits to Western digits for parsing.
 */
export function toEnglishDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));
}

/** Normalizes user search input: Persian/Arabic digits → English, trimmed, lowercased. */
export function normalizeSearchText(value: string): string {
  return toEnglishDigits(value).trim().toLowerCase();
}

/**
 * Formats a number with Persian locale grouping (e.g. ۲۸٬۵۰۰٬۰۰۰).
 */
export function formatPersianNumber(
  value: number,
  options?: { decimals?: number; fallback?: string },
): string {
  if (!Number.isFinite(value)) return options?.fallback ?? '';
  const decimals = options?.decimals ?? 0;
  return new Intl.NumberFormat('fa-IR', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals > 0 ? 0 : 0,
  }).format(value);
}

/** Decimal separators users may type; output is normalized to `.` */
const DECIMAL_SEPARATORS = /[.٫,،]/;

function normalizeNumericInput(input: string, allowDecimal: boolean): string {
  const english = toEnglishDigits(input);

  if (!allowDecimal) {
    return english.replace(/[٬,،\s]/g, '');
  }

  let normalized = english.replace(/٬/g, '').replace(/\s/g, '');
  normalized = normalized.replace(/[٫،]/g, '.');

  const commaCount = (normalized.match(/,/g) ?? []).length;
  if (commaCount === 1) {
    normalized = normalized.replace(',', '.');
  } else if (commaCount > 1) {
    normalized = normalized.replace(/,/g, '');
  }

  return normalized;
}

/**
 * Parses a user-typed Persian/Western number string into a number.
 */
export function parsePersianNumber(input: string, allowDecimal = false): number {
  const normalized = normalizeNumericInput(input, allowDecimal);
  const pattern = allowDecimal ? /[^\d.]/g : /[^\d]/g;
  const cleaned = normalized.replace(pattern, '');
  if (!cleaned) return 0;
  const parsed = allowDecimal ? parseFloat(cleaned) : parseInt(cleaned, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
}

/**
 * Formats user input live with Persian digits and grouping while typing.
 */
export function formatPersianInputLive(
  input: string,
  options?: { allowDecimal?: boolean; maxDecimals?: number },
): string {
  if (!input.trim()) return '';

  const allowDecimal = options?.allowDecimal ?? false;
  const maxDecimals = options?.maxDecimals ?? 2;
  const english = normalizeNumericInput(input, allowDecimal);

  if (!english) return '';

  const trailingSeparator = allowDecimal && DECIMAL_SEPARATORS.test(english) && /[.٫,،]$/.test(english);
  const [intPart = '', decPart = ''] = english.split(DECIMAL_SEPARATORS);

  if (!intPart && !decPart && !trailingSeparator) return '';

  const intNum = intPart === '' ? 0 : parseInt(intPart, 10);
  if (intPart !== '' && Number.isNaN(intNum)) return toPersianDigits(input);

  let result = intPart === '' ? '' : formatPersianNumber(intNum);

  if (allowDecimal && (DECIMAL_SEPARATORS.test(english) || trailingSeparator)) {
    const limitedDec = decPart.slice(0, maxDecimals);
    result = `${result || '۰'}٫${toPersianDigits(limitedDec)}`;
    if (trailingSeparator && !decPart) {
      result = `${intPart === '' ? '۰' : formatPersianNumber(intNum)}٫`;
    }
  }

  return result;
}
