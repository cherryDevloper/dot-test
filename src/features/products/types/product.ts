export const PRODUCT_CATEGORIES = ['الکترونیک', 'پوشاک', 'لوازم خانگی', 'کتاب', 'ورزشی'] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const PRODUCT_STATUSES = ['active', 'draft', 'inactive'] as const;

export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export const STATUS_LABELS: Record<ProductStatus, string> = {
  active: 'فعال',
  draft: 'پیش‌نویس',
  inactive: 'غیرفعال',
};

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  الکترونیک: 'الکترونیک',
  پوشاک: 'پوشاک',
  'لوازم خانگی': 'لوازم خانگی',
  کتاب: 'کتاب',
  ورزشی: 'ورزشی',
};

export interface Product {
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

export interface FilterParams {
  q?: string;
  status?: ProductStatus | '';
  categories?: ProductCategory[];
  minPrice?: number;
  maxPrice?: number;
  minWeight?: number;
  maxWeight?: number;
  page?: number;
  limit?: number;
}

export interface CreateProductDto {
  name: string;
  sku: string;
  category: ProductCategory;
  price: number;
  stock: number;
  weight: number;
  status: ProductStatus;
}

export type UpdateProductDto = Partial<CreateProductDto>;

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export const DEFAULT_PAGE_SIZE = 10;

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

export type PageSize = (typeof PAGE_SIZE_OPTIONS)[number];

export interface ProductStats {
  total: number;
  active: number;
  draft: number;
  inactive: number;
}
