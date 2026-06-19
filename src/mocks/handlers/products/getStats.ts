import { http, HttpResponse } from 'msw';
import * as db from '@features/products/utils/mockDb';
import { networkDelay } from '../../utils';

export const getProductStatsHandler = http.get('/api/products/stats', async () => {
  await networkDelay();
  return HttpResponse.json(db.getProductStats());
});
