export function parseOptionalPositiveNumber(raw: string | null): number | undefined {
  if (!raw) return undefined;
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : undefined;
}

export function normalizeNumberRange(min?: number, max?: number): { min?: number; max?: number } {
  let lo = min && min > 0 ? min : undefined;
  let hi = max && max > 0 ? max : undefined;

  if (lo != null && hi != null && lo > hi) {
    [lo, hi] = [hi, lo];
  }

  return { min: lo, max: hi };
}
