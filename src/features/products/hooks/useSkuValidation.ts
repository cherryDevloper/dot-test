import { useDeferredValue } from 'react';
import { useFormContext } from 'react-hook-form';
import { SKU_REGEX } from '@lib/regex';
import { useSkuCheck } from '@features/products/api';
import type { ProductFormValues } from '@features/products/schemas/productSchema';
import type { SkuValidationStatus } from './isSkuSubmitBlocked';

export type { SkuValidationStatus } from './isSkuSubmitBlocked';
export { isSkuSubmitBlocked } from './isSkuSubmitBlocked';

export function useSkuValidation(excludeId?: string) {
  const { watch } = useFormContext<ProductFormValues>();
  const skuValue = watch('sku');

  const normalizedSku = (skuValue ?? '').toUpperCase().trim();

  const deferredSku = useDeferredValue(normalizedSku);
  const isSkuFormatValid = Boolean(deferredSku && SKU_REGEX.test(deferredSku));

  const { data, isFetching, isPending, isError, isFetched } = useSkuCheck(
    isSkuFormatValid ? deferredSku : '',
    excludeId,
  );

  let status: SkuValidationStatus;
  if (!normalizedSku || !SKU_REGEX.test(normalizedSku)) {
    status = 'idle';
  } else if (deferredSku !== normalizedSku || isFetching || isPending) {
    status = 'checking';
  } else if (isSkuFormatValid && !isFetched && !isError) {
    status = 'checking';
  } else if (isError) {
    status = 'error';
  } else if (data?.isUnique) {
    status = 'valid';
  } else if (data && !data.isUnique) {
    status = 'invalid';
  } else {
    status = 'idle';
  }

  return { status };
}
