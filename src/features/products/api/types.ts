import type { ProductCategory, ProductStatus } from '@features/products/types/product';

/** Wire format returned by GET /products/:id and list items */
export interface ProductApi {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  price: number;
  stock: number;
  weight: number;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

/** Wire format for GET /products */
export interface PaginatedProductsApiResponse {
  data: ProductApi[];
  total: number;
  page: number;
  limit: number;
}

/** Wire format for POST /products */
export type CreateProductApiBody = Omit<ProductApi, 'id' | 'createdAt' | 'updatedAt'>;

/** Wire format for PATCH /products/:id */
export type UpdateProductApiBody = Partial<CreateProductApiBody>;

/** Wire format for GET /products/stats */
export interface ProductStatsApi {
  total: number;
  active: number;
  draft: number;
  inactive: number;
}

/** Wire format for GET /products/sku/check */
export interface SkuCheckApiResponse {
  isUnique: boolean;
}

/** Query string params for GET /products */
export interface ProductsApiQueryParams {
  q?: string;
  status?: ProductStatus;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minWeight?: number;
  maxWeight?: number;
  page?: number;
  limit?: number;
}
