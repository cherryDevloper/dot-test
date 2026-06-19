import { checkSkuHandler } from './products/checkSku';
import { createProductHandler } from './products/create';
import { deleteProductHandler } from './products/delete';
import { getProductByIdHandler } from './products/getById';
import { getProductStatsHandler } from './products/getStats';
import { listProductsHandler } from './products/list';
import { updateProductHandler } from './products/update';

export const handlers = [
  getProductStatsHandler,
  checkSkuHandler,
  getProductByIdHandler,
  listProductsHandler,
  createProductHandler,
  updateProductHandler,
  deleteProductHandler,
];
