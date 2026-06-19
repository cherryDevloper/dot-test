import { Toaster } from 'react-hot-toast';

export function ToastProvider() {
  return (
    <Toaster
      position="top-left"
      toastOptions={{
        duration: 3000,
        style: {
          fontFamily: 'Vazirmatn, Tahoma, system-ui, sans-serif',
          direction: 'rtl',
        },
      }}
    />
  );
}
