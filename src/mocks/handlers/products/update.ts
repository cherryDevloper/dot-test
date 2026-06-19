import { http, HttpResponse } from 'msw';
import * as db from '@features/products/utils/mockDb';
import type { UpdateProductApiBody } from '@features/products/api/types';
import { apiError, networkDelay } from '../../utils';

export const updateProductHandler = http.patch('/api/products/:id', async ({ params, request }) => {
  await networkDelay();
  try {
    const body = (await request.json()) as UpdateProductApiBody;
    const product = db.updateProduct(String(params.id), body);
    return HttpResponse.json(product);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'محصول یافت نشد';
    return apiError(message, 404);
  }
});
