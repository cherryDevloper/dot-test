import type {
  CreateProductDto,
  FilterParams,
  PaginatedResponse,
  Product,
  ProductStats,
  UpdateProductDto,
} from '@features/products/types/product';
import type {
  CreateProductApiBody,
  PaginatedProductsApiResponse,
  ProductApi,
  ProductStatsApi,
  ProductsApiQueryParams,
  SkuCheckApiResponse,
  UpdateProductApiBody,
} from './types';

export function toProduct(api: ProductApi): Product {
  return { ...api };
}

export function toPaginatedProducts(
  response: PaginatedProductsApiResponse,
): PaginatedResponse<Product> {
  return {
    ...response,
    data: response.data.map(toProduct),
  };
}

export function toProductStats(api: ProductStatsApi): ProductStats {
  return { ...api };
}

export function toSkuCheckResult(response: SkuCheckApiResponse): { isUnique: boolean } {
  return { ...response };
}

export function toProductsApiQueryParams(filters: FilterParams): ProductsApiQueryParams {
  const params: ProductsApiQueryParams = {};
  if (filters.q) params.q = filters.q;
  if (filters.status) params.status = filters.status;
  if (filters.categories?.length) params.category = filters.categories.join(',');
  if (filters.minPrice != null) params.minPrice = filters.minPrice;
  if (filters.maxPrice != null) params.maxPrice = filters.maxPrice;
  if (filters.minWeight != null) params.minWeight = filters.minWeight;
  if (filters.maxWeight != null) params.maxWeight = filters.maxWeight;
  if (filters.page) params.page = filters.page;
  if (filters.limit) params.limit = filters.limit;
  return params;
}

export function toCreateProductApiBody(dto: CreateProductDto): CreateProductApiBody {
  return { ...dto };
}

export function toUpdateProductApiBody(dto: UpdateProductDto): UpdateProductApiBody {
  return { ...dto };
}
