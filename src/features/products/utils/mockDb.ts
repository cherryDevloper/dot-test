import { normalizeSearchText } from '@lib/persian';
import type {
  CreateProductDto,
  FilterParams,
  PaginatedResponse,
  Product,
  ProductStats,
  UpdateProductDto,
} from '@features/products/types/product';
import { DEFAULT_PAGE_SIZE } from '@features/products/types/product';

export const MOCK_PRODUCT_COUNT = 250;

let products: Product[] = createSeedProducts();

function generateId(): string {
  return crypto.randomUUID();
}

function createSeedProducts(): Product[] {
  const now = new Date().toISOString();
  const baseSeeds: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>[] = [
    {
      name: 'لپ‌تاپ ایسوس VivoBook',
      sku: 'EL-1001',
      category: 'الکترونیک',
      price: 28500000,
      stock: 12,
      weight: 1.8,
      status: 'active',
    },
    {
      name: 'گوشی سامسونگ Galaxy A54',
      sku: 'EL-1002',
      category: 'الکترونیک',
      price: 18500000,
      stock: 25,
      weight: 0.2,
      status: 'active',
    },
    {
      name: 'تبلت اپل iPad Pro',
      sku: 'EL-1003',
      category: 'الکترونیک',
      price: 42000000,
      stock: 8,
      weight: 0.68,
      status: 'active',
    },
    {
      name: 'هدفون سونی WH-1000XM5',
      sku: 'EL-1004',
      category: 'الکترونیک',
      price: 15800000,
      stock: 15,
      weight: 0.25,
      status: 'draft',
    },
    {
      name: 'مانیتور ال‌جی 27 اینچ',
      sku: 'EL-1005',
      category: 'الکترونیک',
      price: 12500000,
      stock: 10,
      weight: 5.2,
      status: 'active',
    },
    {
      name: 'پیراهن مردانه برند برنا',
      sku: 'PO-2001',
      category: 'پوشاک',
      price: 890000,
      stock: 50,
      weight: 0.3,
      status: 'active',
    },
    {
      name: 'کفش ورزشی نایکی Air Max',
      sku: 'PO-2002',
      category: 'پوشاک',
      price: 4500000,
      stock: 20,
      weight: 0.8,
      status: 'active',
    },
    {
      name: 'کیف چرم دست‌دوز',
      sku: 'PO-2003',
      category: 'پوشاک',
      price: 3200000,
      stock: 7,
      weight: 0.5,
      status: 'inactive',
    },
    {
      name: 'جاروبرقی بوش سری 8',
      sku: 'LH-3001',
      category: 'لوازم خانگی',
      price: 9800000,
      stock: 6,
      weight: 7.5,
      status: 'active',
    },
    {
      name: 'میکسر آشپزخانه فیلیپس',
      sku: 'LH-3002',
      category: 'لوازم خانگی',
      price: 2100000,
      stock: 18,
      weight: 2.1,
      status: 'active',
    },
    {
      name: 'معماری نرم‌افزار (کتاب)',
      sku: 'KT-4001',
      category: 'کتاب',
      price: 450000,
      stock: 30,
      weight: 0.6,
      status: 'active',
    },
    {
      name: 'رمان صد سال تنهایی',
      sku: 'KT-4002',
      category: 'کتاب',
      price: 280000,
      stock: 22,
      weight: 0.4,
      status: 'draft',
    },
    {
      name: 'دوچرخه کوهستانی',
      sku: 'VR-5001',
      category: 'ورزشی',
      price: 8900000,
      stock: 5,
      weight: 14.0,
      status: 'active',
    },
    {
      name: 'دمبل 10 کیلویی',
      sku: 'VR-5002',
      category: 'ورزشی',
      price: 1200000,
      stock: 40,
      weight: 10.0,
      status: 'active',
    },
    {
      name: 'یوگا مت حرفه‌ای',
      sku: 'VR-5003',
      category: 'ورزشی',
      price: 650000,
      stock: 35,
      weight: 1.2,
      status: 'active',
    },
  ];

  const seeds = Array.from({ length: MOCK_PRODUCT_COUNT }, (_, index) => {
    const base = baseSeeds[index % baseSeeds.length];
    const batch = Math.floor(index / baseSeeds.length);
    const prefix = base.sku.split('-')[0]!;
    const sku = `${prefix}-${String(1001 + index).padStart(4, '0')}`;

    return {
      ...base,
      name: batch > 0 ? `${base.name} (${batch + 1})` : base.name,
      sku,
      price: base.price + batch * 50_000,
      stock: Math.max(1, base.stock - batch * 2),
    };
  });

  return seeds.map((seed) => ({
    ...seed,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  }));
}

/** Reset in-memory store — used in tests */
export function resetMockDb(): void {
  products = createSeedProducts();
}

export function getProducts(params: FilterParams = {}): PaginatedResponse<Product> {
  const page = params.page ?? 1;
  const limit = params.limit ?? DEFAULT_PAGE_SIZE;
  const q = normalizeSearchText(params.q ?? '');

  let filtered = [...products];

  if (q) {
    filtered = filtered.filter(
      (p) => normalizeSearchText(p.name).includes(q) || normalizeSearchText(p.sku).includes(q),
    );
  }

  if (params.status) {
    filtered = filtered.filter((p) => p.status === params.status);
  }

  if (params.categories?.length) {
    filtered = filtered.filter((p) => params.categories!.includes(p.category));
  }

  if (params.minPrice != null) {
    filtered = filtered.filter((p) => p.price >= params.minPrice!);
  }

  if (params.maxPrice != null) {
    filtered = filtered.filter((p) => p.price <= params.maxPrice!);
  }

  if (params.minWeight != null) {
    filtered = filtered.filter((p) => p.weight >= params.minWeight!);
  }

  if (params.maxWeight != null) {
    filtered = filtered.filter((p) => p.weight <= params.maxWeight!);
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  return { data, total, page, limit };
}

export function getProductById(id: string): Product {
  const product = products.find((p) => p.id === id);
  if (!product) {
    throw new Error('محصول یافت نشد');
  }
  return { ...product };
}

export function createProduct(data: CreateProductDto): Product {
  const now = new Date().toISOString();
  const product: Product = {
    id: generateId(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };
  products = [product, ...products];
  return { ...product };
}

export function updateProduct(id: string, data: UpdateProductDto): Product {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    throw new Error('محصول یافت نشد');
  }
  const updated: Product = {
    ...products[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  products[index] = updated;
  return { ...updated };
}

export function deleteProduct(id: string): void {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    throw new Error('محصول یافت نشد');
  }
  products = products.filter((p) => p.id !== id);
}

export function checkSkuUnique(sku: string, excludeId?: string): { isUnique: boolean } {
  const normalizedSku = sku.toUpperCase();
  const editingProduct = excludeId ? products.find((p) => p.id === excludeId) : undefined;
  const isUnchangedSku = editingProduct?.sku === normalizedSku;

  // Simulate transient API failures for new/changed SKUs only (not re-validating on edit open).
  if (!isUnchangedSku && Math.random() < 0.15) {
    throw new Error('خطای سرور');
  }

  const exists = products.some((p) => p.sku === normalizedSku && p.id !== excludeId);
  return { isUnique: !exists };
}

export function getProductStats(): ProductStats {
  return {
    total: products.length,
    active: products.filter((p) => p.status === 'active').length,
    draft: products.filter((p) => p.status === 'draft').length,
    inactive: products.filter((p) => p.status === 'inactive').length,
  };
}
