import { describe, expect, it } from 'vitest';
import {
  normalizeNumberRange,
  parseOptionalPositiveNumber,
} from '@features/products/utils/filterParams';

describe('filterParams', () => {
  describe('parseOptionalPositiveNumber', () => {
    it('returns undefined for empty or invalid values', () => {
      expect(parseOptionalPositiveNumber(null)).toBeUndefined();
      expect(parseOptionalPositiveNumber('')).toBeUndefined();
      expect(parseOptionalPositiveNumber('abc')).toBeUndefined();
      expect(parseOptionalPositiveNumber('0')).toBeUndefined();
      expect(parseOptionalPositiveNumber('-5')).toBeUndefined();
    });

    it('parses positive numbers', () => {
      expect(parseOptionalPositiveNumber('1000000')).toBe(1_000_000);
      expect(parseOptionalPositiveNumber('1.5')).toBe(1.5);
    });
  });

  describe('normalizeNumberRange', () => {
    it('swaps min and max when reversed', () => {
      expect(normalizeNumberRange(5000000, 1000000)).toEqual({
        min: 1_000_000,
        max: 5_000_000,
      });
    });

    it('drops non-positive bounds', () => {
      expect(normalizeNumberRange(0, 10)).toEqual({ max: 10 });
      expect(normalizeNumberRange(5, 0)).toEqual({ min: 5 });
    });
  });
});
