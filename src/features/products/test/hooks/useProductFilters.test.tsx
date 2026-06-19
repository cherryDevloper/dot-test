import { describe, expect, it, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useProductFilters } from '@features/products/hooks/useProductFilters';
import { SEARCH_DEBOUNCE_MS } from '@lib/constants';

function createWrapper(initialEntries: string[]) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>;
  };
}

describe('useProductFilters', () => {
  it('hydrates filters from URL on mount', () => {
    const { result } = renderHook(() => useProductFilters(), {
      wrapper: createWrapper(['/products?q=سامسونگ&status=active&category=الکترونیک&page=2']),
    });

    expect(result.current.searchInput).toBe('سامسونگ');
    expect(result.current.filters.status).toBe('active');
    expect(result.current.filters.categories).toEqual(['الکترونیک']);
    expect(result.current.filters.page).toBe(2);
    expect(result.current.filters.limit).toBe(10);
  });

  it('hydrates page size from URL', () => {
    const { result } = renderHook(() => useProductFilters(), {
      wrapper: createWrapper(['/products?limit=25&page=2']),
    });

    expect(result.current.filters.limit).toBe(25);
    expect(result.current.filters.page).toBe(2);
  });

  it('updates page size and resets to page 1', () => {
    const { result } = renderHook(() => useProductFilters(), {
      wrapper: createWrapper(['/products?page=2']),
    });

    act(() => {
      result.current.setPageSize(50);
    });

    expect(result.current.filters.limit).toBe(50);
    expect(result.current.filters.page).toBe(1);
  });

  it('debounces search input before updating URL', async () => {
    vi.useFakeTimers();

    const { result } = renderHook(() => useProductFilters(), {
      wrapper: createWrapper(['/products']),
    });

    act(() => {
      result.current.setSearchInput('ایسوس');
    });

    expect(result.current.filters.q).toBeUndefined();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(SEARCH_DEBOUNCE_MS);
    });

    expect(result.current.filters.q).toBe('ایسوس');
    expect(result.current.filters.page).toBe(1);

    vi.useRealTimers();
  });

  it('hydrates range filters from URL', () => {
    const { result } = renderHook(() => useProductFilters(), {
      wrapper: createWrapper([
        '/products?minPrice=1000000&maxPrice=5000000&minWeight=0.5&maxWeight=2',
      ]),
    });

    expect(result.current.filters.minPrice).toBe(1_000_000);
    expect(result.current.filters.maxPrice).toBe(5_000_000);
    expect(result.current.filters.minWeight).toBe(0.5);
    expect(result.current.filters.maxWeight).toBe(2);
  });

  it('updates price range and resets to page 1', () => {
    const { result } = renderHook(() => useProductFilters(), {
      wrapper: createWrapper(['/products?page=3']),
    });

    act(() => {
      result.current.setPriceRange({ min: 2_000_000, max: 10_000_000 });
    });

    expect(result.current.filters.minPrice).toBe(2_000_000);
    expect(result.current.filters.maxPrice).toBe(10_000_000);
    expect(result.current.filters.page).toBe(1);
  });

  it('clears all filters', () => {
    const { result } = renderHook(() => useProductFilters(), {
      wrapper: createWrapper([
        '/products?q=test&status=active&page=2&minPrice=1000000&minWeight=1',
      ]),
    });

    act(() => {
      result.current.clearFilters();
    });

    expect(result.current.searchInput).toBe('');
    expect(result.current.filters.q).toBeUndefined();
    expect(result.current.filters.status).toBeUndefined();
    expect(result.current.filters.minPrice).toBeUndefined();
    expect(result.current.filters.minWeight).toBeUndefined();
    expect(result.current.filters.page).toBe(1);
  });
});
