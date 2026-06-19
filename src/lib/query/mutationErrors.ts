import toast from 'react-hot-toast';

export function getMutationErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return 'خطای ناشناخته';
}

export function showMutationError(error: unknown): void {
  toast.error(getMutationErrorMessage(error));
}
