import { z } from 'zod';
import { SKU_FORMAT_MESSAGE, SKU_REGEX } from '@lib/regex';
import { PRODUCT_CATEGORIES, PRODUCT_STATUSES } from '@features/products/types/product';
import { isWeightRequiredForCategory } from '@features/products/utils/categoryRules';

export const productFormSchema = z
  .object({
    name: z
      .string()
      .min(2, 'نام محصول باید حداقل ۲ کاراکتر باشد')
      .max(100, 'نام محصول نباید بیش از ۱۰۰ کاراکتر باشد'),
    sku: z
      .string()
      .transform((val) => val.toUpperCase())
      .pipe(
        z
          .string()
          .regex(SKU_REGEX, SKU_FORMAT_MESSAGE),
      ),
    category: z.enum(PRODUCT_CATEGORIES),
    price: z.coerce
      .number()
      .int('قیمت باید عدد صحیح باشد')
      .positive('قیمت باید بیشتر از صفر باشد'),
    stock: z.coerce
      .number()
      .int('موجودی باید عدد صحیح باشد')
      .min(0, 'موجودی نمی‌تواند منفی باشد'),
    weight: z.coerce
      .number()
      .min(0, 'وزن نمی‌تواند منفی باشد'),
    status: z.enum(PRODUCT_STATUSES),
  })
  .superRefine((data, ctx) => {
    if (isWeightRequiredForCategory(data.category) && data.weight <= 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'برای محصولات الکترونیک، وزن باید بیشتر از صفر باشد',
        path: ['weight'],
      });
    }
  });

export type ProductFormInput = z.input<typeof productFormSchema>;
export type ProductFormValues = z.output<typeof productFormSchema>;
