import { Controller } from 'react-hook-form';
import type { useProductFormFields } from '@features/products/hooks/useProductFormFields';
import { FormGroup, FormSection } from '@components/form';
import { Dropdown, FarsiInput, PersianNumberInput } from '@components/ui';
import { SkuValidationStatusMessage } from './SkuValidationStatus';

type ProductFormFieldsProps = ReturnType<typeof useProductFormFields>;

export function ProductFormFields({
  register,
  control,
  errors,
  skuStatus,
  showSkuFormatError,
  showSkuInputError,
  showSkuInputSuccess,
  isWeightRequired,
  categoryOptions,
  statusOptions,
}: ProductFormFieldsProps) {
  return (
    <div className="space-y-5">
      <FormSection title="اطلاعات پایه" description="نام و شناسه یکتای محصول را مشخص کنید.">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormGroup
            id="product-name"
            label="نام محصول"
            required
            error={errors.name?.message}
            className="sm:col-span-2"
          >
            <FarsiInput
              id="product-name"
              className={errors.name ? 'form-input-error' : ''}
              placeholder="مثال: لپ‌تاپ ایسوس VivoBook"
              {...register('name')}
            />
          </FormGroup>

          <div className="sm:col-span-2 lg:col-span-1">
            <FormGroup id="product-sku" label="SKU" required error={showSkuFormatError}>
              <FarsiInput
                id="product-sku"
                className={` ${
                  showSkuInputError
                    ? 'form-input-error'
                    : showSkuInputSuccess
                      ? 'form-input-success'
                      : ''
                }`}
                placeholder="EL-1023"
                dir="ltr"
                style={{ textAlign: 'left' }}
                {...register('sku')}
              />
            </FormGroup>
            <SkuValidationStatusMessage status={skuStatus} />
          </div>
        </div>
      </FormSection>

      <FormSection title="دسته‌بندی و وضعیت" description="محصول در کدام بخش نمایش داده شود و وضعیت انتشار آن چیست.">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormGroup id="product-category" label="دسته‌بندی" required error={errors.category?.message}>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <Dropdown
                  value={field.value}
                  onChange={field.onChange}
                  options={categoryOptions}
                  placeholder="انتخاب دسته‌بندی"
                />
              )}
            />
          </FormGroup>

          <FormGroup id="product-status" label="وضعیت" required error={errors.status?.message}>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Dropdown
                  value={field.value}
                  onChange={field.onChange}
                  options={statusOptions}
                  placeholder="انتخاب وضعیت"
                />
              )}
            />
          </FormGroup>
        </div>
      </FormSection>

      <FormSection
        title="قیمت‌گذاری و موجودی"
        description="قیمت فروش، تعداد موجودی انبار و وزن محصول را وارد کنید."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FormGroup id="product-price" label="قیمت (تومان)" required error={errors.price?.message}>
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <PersianNumberInput
                  id="product-price"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="۰"
                  error={Boolean(errors.price)}
                />
              )}
            />
          </FormGroup>

          <FormGroup id="product-stock" label="موجودی" required error={errors.stock?.message}>
            <Controller
              name="stock"
              control={control}
              render={({ field }) => (
                <PersianNumberInput
                  id="product-stock"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="۰"
                  error={Boolean(errors.stock)}
                />
              )}
            />
          </FormGroup>

          <FormGroup
            id="product-weight"
            label="وزن (kg)"
            required={isWeightRequired}
            error={errors.weight?.message}
            className="sm:col-span-2 lg:col-span-1"
          >
            <Controller
              name="weight"
              control={control}
              render={({ field }) => (
                <PersianNumberInput
                  id="product-weight"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="۰"
                  allowDecimal
                  decimals={2}
                  error={Boolean(errors.weight)}
                />
              )}
            />
          </FormGroup>
        </div>
      </FormSection>
    </div>
  );
}
