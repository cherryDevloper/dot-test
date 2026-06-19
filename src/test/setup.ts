import '@testing-library/jest-dom/vitest';
import { afterAll, afterEach, beforeAll, beforeEach, vi } from 'vitest';
import { resetMockDb } from '@features/products/utils/mockDb';
import { queryClient } from '@lib/query/queryClient';
import { server } from '../mocks/server';

const ROW_HEIGHT_PX = 49;

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

vi.mock('@tanstack/react-virtual', () => ({
  useVirtualizer: ({ count }: { count: number }) => ({
    getVirtualItems: () =>
      Array.from({ length: count }, (_, index) => ({
        index,
        start: index * ROW_HEIGHT_PX,
        size: ROW_HEIGHT_PX,
        key: index,
        end: (index + 1) * ROW_HEIGHT_PX,
      })),
    getTotalSize: () => count * ROW_HEIGHT_PX,
    measureElement: () => undefined,
  }),
}));

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'error' });
});

beforeEach(() => {
  resetMockDb();
});

afterEach(() => {
  server.resetHandlers();
  queryClient.clear();
});

afterAll(() => {
  server.close();
});
