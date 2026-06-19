import { FormProvider } from 'react-hook-form';
import type { FormEvent } from 'react';
import type { Product } from '@features/products/types/product';
import type { useProductMutations } from '@features/products/api';
import { useProductFormModal } from '@features/products/hooks/useProductFormModal';
import { useProductFormFields } from '@features/products/hooks/useProductFormFields';
import { IconCheck } from '@tabler/icons-react';
import { ProductFormFields } from './ProductFormFields';
import { Modal, Button } from '@components/ui';

interface ProductFormModalProps {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
  mutations: ReturnType<typeof useProductMutations>;
}

interface ProductFormModalContentProps {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
  isEdit: boolean;
  isSubmitting: boolean;
  apiError: string | null;
  onSubmit: (event?: FormEvent<HTMLFormElement>) => void;
}

function ProductFormModalContent({
  isOpen,
  product,
  onClose,
  isEdit,
  isSubmitting,
  apiError,
  onSubmit,
}: ProductFormModalContentProps) {
  const formFields = useProductFormFields(product?.id);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (formFields.isSkuBlocked) return;
    onSubmit(event);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title={isEdit ? 'ویرایش محصول' : 'افزودن محصول جدید'}
      description={
        isEdit
          ? 'اطلاعات محصول را به‌روزرسانی کنید.'
          : 'جزئیات محصول جدید را وارد کنید.'
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
            انصراف
          </Button>
          <Button
            type="submit"
            form="product-form"
            loading={isSubmitting}
            disabled={formFields.isSkuBlocked}
          >
            <IconCheck size={15} />
            {isEdit ? 'ذخیره تغییرات' : 'افزودن محصول'}
          </Button>
        </>
      }
    >
      {apiError && <div className="mb-5 alert-error">{apiError}</div>}

      <form id="product-form" onSubmit={handleSubmit}>
        <ProductFormFields {...formFields} />
      </form>
    </Modal>
  );
}

export function ProductFormModal({
  isOpen,
  product,
  onClose,
  mutations,
}: ProductFormModalProps) {
  const { methods, isEdit, isSubmitting, apiError, onSubmit } = useProductFormModal({
    isOpen,
    product,
    onClose,
    mutations,
  });

  return (
    <FormProvider {...methods}>
      <ProductFormModalContent
        isOpen={isOpen}
        product={product}
        onClose={onClose}
        isEdit={isEdit}
        isSubmitting={isSubmitting}
        apiError={apiError}
        onSubmit={onSubmit}
      />
    </FormProvider>
  );
}
