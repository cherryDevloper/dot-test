import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_STATUSES,
  STATUS_LABELS,
} from '@features/products/types/product';
import type { ProductFormValues } from '@features/products/schemas/productSchema';
import { isWeightRequiredForCategory } from '@features/products/utils/categoryRules';
import {
  isSkuSubmitBlocked,
  useSkuValidation,
} from '@features/products/hooks/useSkuValidation';
import { SKU_REGEX } from '@lib/regex';

export function useProductFormFields(excludeId?: string) {
  const {
    register,
    control,
    watch,
    trigger,
    formState: { errors },
  } = useFormContext<ProductFormValues>();

  const { status: skuStatus } = useSkuValidation(excludeId);
  const isSkuBlocked = isSkuSubmitBlocked(skuStatus);

  const skuValue = watch('sku');
  const normalizedSku = (skuValue ?? '').toUpperCase().trim();
  const isSkuFormatValid = Boolean(normalizedSku && SKU_REGEX.test(normalizedSku));
  const showSkuFormatError = !isSkuFormatValid ? errors.sku?.message : undefined;
  const showSkuInputError =
    Boolean(showSkuFormatError) || skuStatus === 'invalid' || skuStatus === 'error';
  const showSkuInputSuccess = skuStatus === 'valid';

  useEffect(() => {
    if (!isSkuFormatValid) return;
    void trigger('sku');
  }, [normalizedSku, isSkuFormatValid, trigger]);

  const category = watch('category');
  const isWeightRequired = isWeightRequiredForCategory(category);

  const categoryOptions = PRODUCT_CATEGORIES.map((c) => ({ value: c, label: c }));
  const statusOptions = PRODUCT_STATUSES.map((s) => ({ value: s, label: STATUS_LABELS[s] }));

  return {
    register,
    control,
    errors,
    skuStatus,
    isSkuBlocked,
    showSkuFormatError,
    showSkuInputError,
    showSkuInputSuccess,
    isWeightRequired,
    categoryOptions,
    statusOptions,
  };
}
