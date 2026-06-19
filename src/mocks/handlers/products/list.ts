import { http, HttpResponse } from 'msw';
import * as db from '@features/products/utils/mockDb';
import { networkDelay, parseFilterParams } from '../../utils';

export const listProductsHandler = http.get('/api/products', async ({ request }) => {
  await networkDelay();
  const url = new URL(request.url);
  const filters = parseFilterParams(url.searchParams);
  return HttpResponse.json(db.getProducts(filters));
});
