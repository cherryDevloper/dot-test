import { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ProductsPage } from './lazyPages';
import { RouteFallback } from './RouteFallback';

export function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/products" element={<ProductsPage />} />
      </Routes>
    </Suspense>
  );
}
