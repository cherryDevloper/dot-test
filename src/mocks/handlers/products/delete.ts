import { http, HttpResponse } from 'msw';
import * as db from '@features/products/utils/mockDb';
import { apiError, networkDelay } from '../../utils';

export const deleteProductHandler = http.delete('/api/products/:id', async ({ params }) => {
  await networkDelay();
  try {
    db.deleteProduct(String(params.id));
    return new HttpResponse(null, { status: 204 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'محصول یافت نشد';
    return apiError(message, 404);
  }
});
