export type SkuValidationStatus = 'idle' | 'checking' | 'valid' | 'invalid' | 'error';

export function isSkuSubmitBlocked(status: SkuValidationStatus): boolean {
  return status === 'checking' || status === 'invalid' || status === 'error';
}
