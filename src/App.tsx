import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@components/layout';
import { ErrorBoundary } from '@components/errorBoundary';
import { ToastProvider } from '@components/ui';
import { ProductsPage } from '@features/products';

export function App() {
  return (
    <>
      <ToastProvider />
      <AppShell>
        <ErrorBoundary fallbackTitle="خطا در بارگذاری برنامه">
          <Routes>
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<ProductsPage />} />
          </Routes>
        </ErrorBoundary>
      </AppShell>
    </>
  );
}
