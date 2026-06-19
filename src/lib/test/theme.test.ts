import { describe, expect, it } from 'vitest';
import { resolveTheme } from '@lib/theme';

describe('theme', () => {
  it('resolves light and dark themes directly', () => {
    expect(resolveTheme('light')).toBe('light');
    expect(resolveTheme('dark')).toBe('dark');
  });
});
