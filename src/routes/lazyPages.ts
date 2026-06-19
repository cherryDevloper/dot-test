import { lazy } from 'react';

export const ProductsPage = lazy(() =>
  import('@features/products/pages/ProductsPage').then((module) => ({
    default: module.ProductsPage,
  })),
);
