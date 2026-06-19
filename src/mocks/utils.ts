import { HttpResponse } from 'msw';
import type { FilterParams, ProductCategory, ProductStatus } from '@features/products/types/product';
import { PRODUCT_CATEGORIES } from '@features/products/types/product';

export async function networkDelay(): Promise<void> {
  if (import.meta.env.MODE === 'test') return;

  const duration = Math.floor(Math.random() * 401) + 400;
  await new Promise((resolve) => setTimeout(resolve, duration));
}

export function parseFilterParams(searchParams: URLSearchParams): FilterParams {
  const q = searchParams.get('q') ?? undefined;
  const status = (searchParams.get('status') ?? undefined) as ProductStatus | undefined;
  const page = Number(searchParams.get('page') ?? '1');
  const limit = Number(searchParams.get('limit') ?? '10');
  const categoryRaw = searchParams.get('category');

  const categories = categoryRaw
    ? categoryRaw
        .split(',')
        .map((c) => c.trim())
        .filter((c): c is ProductCategory =>
          PRODUCT_CATEGORIES.includes(c as ProductCategory),
        )
    : undefined;

  return {
    q: q || undefined,
    status: status || undefined,
    categories: categories?.length ? categories : undefined,
    page: Number.isNaN(page) || page < 1 ? 1 : page,
    limit: Number.isNaN(limit) || limit < 1 ? 10 : limit,
  };
}

export function apiError(message: string, status: number) {
  return HttpResponse.json({ message }, { status });
}
