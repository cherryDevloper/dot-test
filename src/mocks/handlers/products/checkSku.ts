import { http, HttpResponse } from 'msw';
import * as db from '@features/products/utils/mockDb';
import { apiError, networkDelay } from '../../utils';

export const checkSkuHandler = http.get('/api/products/sku/check', async ({ request }) => {
  await networkDelay();
  const url = new URL(request.url);
  const sku = url.searchParams.get('sku') ?? '';
  const excludeId = url.searchParams.get('excludeId') ?? undefined;

  try {
    return HttpResponse.json(db.checkSkuUnique(sku, excludeId));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'خطای سرور';
    return apiError(message, 500);
  }
});
