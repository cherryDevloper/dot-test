import { describe, expect, it } from 'vitest';
import {
  formatPersianInputLive,
  formatPersianNumber,
  normalizeSearchText,
  parsePersianNumber,
  toEnglishDigits,
  toPersianDigits,
} from '@lib/persian';

describe('persian utils', () => {
  it('converts digits to Persian', () => {
    expect(toPersianDigits(15)).toBe('۱۵');
    expect(toPersianDigits('EL-1001')).toBe('EL-۱۰۰۱');
  });

  it('parses Persian formatted numbers', () => {
    expect(parsePersianNumber('۲۸٬۵۰۰٬۰۰۰')).toBe(28500000);
    expect(parsePersianNumber('18500000')).toBe(18500000);
  });

  it('parses decimal numbers with comma or dot separators', () => {
    expect(parsePersianNumber('0,5', true)).toBe(0.5);
    expect(parsePersianNumber('۰,۵', true)).toBe(0.5);
    expect(parsePersianNumber('0.5', true)).toBe(0.5);
    expect(parsePersianNumber('۰٫۵', true)).toBe(0.5);
    expect(parsePersianNumber('1,25', true)).toBe(1.25);
  });

  it('normalizes Arabic/Persian digits to English', () => {
    expect(toEnglishDigits('۱۲۳')).toBe('123');
  });

  it('normalizes search text for matching', () => {
    expect(normalizeSearchText('  EL-۱۰۰۲  ')).toBe('el-1002');
  });

  it('formats numbers with fa-IR grouping', () => {
    expect(formatPersianNumber(28500000)).toContain('۲۸');
  });

  it('formats input live while typing', () => {
    expect(formatPersianInputLive('100000')).toBe('۱۰۰٬۰۰۰');
    expect(formatPersianInputLive('18500000')).toBe('۱۸٬۵۰۰٬۰۰۰');
    expect(formatPersianInputLive('1.5', { allowDecimal: true, maxDecimals: 2 })).toContain('٫');
    expect(formatPersianInputLive('0,5', { allowDecimal: true, maxDecimals: 2 })).toBe('۰٫۵');
    expect(formatPersianInputLive('0,', { allowDecimal: true, maxDecimals: 2 })).toBe('۰٫');
  });
});
