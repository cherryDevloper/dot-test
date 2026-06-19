import { http, HttpResponse } from 'msw';
import * as db from '@features/products/utils/mockDb';
import { apiError, networkDelay } from '../../utils';

export const getProductByIdHandler = http.get('/api/products/:id', async ({ params }) => {
  await networkDelay();
  try {
    return HttpResponse.json(db.getProductById(String(params.id)));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'محصول یافت نشد';
    return apiError(message, 404);
  }
});
