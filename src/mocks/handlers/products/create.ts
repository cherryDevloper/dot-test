import { http, HttpResponse } from 'msw';
import * as db from '@features/products/utils/mockDb';
import type { CreateProductApiBody } from '@features/products/api/types';
import { networkDelay } from '../../utils';

export const createProductHandler = http.post('/api/products', async ({ request }) => {
  await networkDelay();
  const body = (await request.json()) as CreateProductApiBody;
  const product = db.createProduct(body);
  return HttpResponse.json(product, { status: 201 });
});
