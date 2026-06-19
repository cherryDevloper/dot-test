import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import type { Product } from '@features/products/types/product';
import type { useProductMutations } from '@features/products/api';
import {
  productFormSchema,
  type ProductFormInput,
  type ProductFormValues,
} from '@features/products/schemas/productSchema';

const defaultValues: ProductFormValues = {
  name: '',
  sku: '',
  category: 'الکترونیک',
  price: 0,
  stock: 0,
  weight: 0,
  status: 'draft',
};

interface UseProductFormModalOptions {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
  mutations: ReturnType<typeof useProductMutations>;
}

export function useProductFormModal({
  isOpen,
  product,
  onClose,
  mutations,
}: UseProductFormModalOptions) {
  const isEdit = product !== null;
  const { createMutation, updateMutation } = mutations;

  const methods = useForm<ProductFormInput, unknown, ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues,
    mode: 'onBlur',
  });

  const { reset } = methods;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const error = isEdit ? updateMutation.error : createMutation.error;
  const apiError = error
    ? error instanceof Error
      ? error.message
      : 'خطا در ذخیره محصول'
    : null;

  useEffect(() => {
    if (!isOpen) return;

    createMutation.reset();
    updateMutation.reset();

    if (product) {
      reset({
        name: product.name,
        sku: product.sku,
        category: product.category,
        price: product.price,
        stock: product.stock,
        weight: product.weight,
        status: product.status,
      });
    } else {
      reset(defaultValues);
    }
    // Mutation result objects change when reset() runs — keep them out of deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sync form when modal opens or product changes
  }, [isOpen, product?.id, reset]);

  const onSubmit = methods.handleSubmit((values) => {
    if (isEdit && product) {
      updateMutation.mutate(
        { id: product.id, data: values },
        {
          onSuccess: () => {
            toast.success('محصول با موفقیت ویرایش شد');
            onClose();
          },
        },
      );
      return;
    }

    createMutation.mutate(values, {
      onSuccess: () => {
        toast.success('محصول با موفقیت ایجاد شد');
        onClose();
      },
    });
  });

  return {
    methods,
    isEdit,
    isSubmitting,
    apiError,
    onSubmit,
  };
}
