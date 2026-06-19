import { AppShell } from '@components/layout';
import { ErrorBoundary } from '@components/errorBoundary';
import { ToastProvider } from '@components/ui';
import { AppRoutes } from '@routes/index';

export function App() {
  return (
    <>
      <ToastProvider />
      <AppShell>
        <ErrorBoundary fallbackTitle="خطا در بارگذاری برنامه">
          <AppRoutes />
        </ErrorBoundary>
      </AppShell>
    </>
  );
}
