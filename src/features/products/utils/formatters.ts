import { formatPersianNumber, toPersianDigits } from '@lib/persian';

export function formatPrice(price: number): string {
  return `${formatPersianNumber(price)} ت`;
}

export function formatNumber(value: number, decimals = 0): string {
  return formatPersianNumber(value, { decimals });
}

export function formatWeight(weight: number): string {
  const formatted = formatPersianNumber(weight, { decimals: weight % 1 === 0 ? 0 : 1 });
  return `${formatted} کیلو`;
}

export function formatSku(sku: string): string {
  return toPersianDigits(sku);
}
