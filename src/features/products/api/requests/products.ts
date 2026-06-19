import { apiClient } from '@lib/api';
import type {
  CreateProductDto,
  FilterParams,
  PaginatedResponse,
  Product,
  UpdateProductDto,
} from '@features/products/types/product';
import {
  toCreateProductApiBody,
  toPaginatedProducts,
  toProduct,
  toProductsApiQueryParams,
  toUpdateProductApiBody,
} from '../mappers';
import type {
  CreateProductApiBody,
  PaginatedProductsApiResponse,
  ProductApi,
  UpdateProductApiBody,
} from '../types';

export async function getProducts(
  params: FilterParams,
): Promise<PaginatedResponse<Product>> {
  const { data } = await apiClient.get<PaginatedProductsApiResponse>('/products', {
    params: toProductsApiQueryParams(params),
  });
  return toPaginatedProducts(data);
}

export async function getProductById(id: string): Promise<Product> {
  const { data } = await apiClient.get<ProductApi>(`/products/${id}`);
  return toProduct(data);
}

export async function createProduct(data: CreateProductDto): Promise<Product> {
  const body: CreateProductApiBody = toCreateProductApiBody(data);
  const { data: product } = await apiClient.post<ProductApi>('/products', body);
  return toProduct(product);
}

export async function updateProduct(
  id: string,
  data: UpdateProductDto,
): Promise<Product> {
  const body: UpdateProductApiBody = toUpdateProductApiBody(data);
  const { data: product } = await apiClient.patch<ProductApi>(`/products/${id}`, body);
  return toProduct(product);
}

export async function deleteProduct(id: string): Promise<void> {
  await apiClient.delete(`/products/${id}`);
}
