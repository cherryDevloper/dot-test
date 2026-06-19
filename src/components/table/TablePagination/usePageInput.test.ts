import { describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import { usePageInput } from './usePageInput';

describe('usePageInput', () => {
  it('commits a valid page on blur', () => {
    const onPageChange = vi.fn();

    const { result, rerender } = renderHook(
      (props: { currentPage: number }) =>
        usePageInput({ currentPage: props.currentPage, totalPages: 25, onPageChange }),
      { initialProps: { currentPage: 1 } },
    );

    act(() => {
      result.current.onChange({ target: { value: '۵' } } as ChangeEvent<HTMLInputElement>);
    });
    act(() => {
      result.current.onBlur();
    });

    expect(onPageChange).toHaveBeenCalledWith(5);

    rerender({ currentPage: 5 });
    expect(result.current.value).toBe('۵');
  });

  it('clamps out-of-range values to totalPages', () => {
    const onPageChange = vi.fn();

    const { result } = renderHook(() =>
      usePageInput({ currentPage: 1, totalPages: 25, onPageChange }),
    );

    act(() => {
      result.current.onChange({ target: { value: '۹۹' } } as ChangeEvent<HTMLInputElement>);
    });
    act(() => {
      result.current.onBlur();
    });

    expect(onPageChange).toHaveBeenCalledWith(25);
  });

  it('commits on Enter', () => {
    const onPageChange = vi.fn();

    const { result } = renderHook(() =>
      usePageInput({ currentPage: 1, totalPages: 25, onPageChange }),
    );

    act(() => {
      result.current.onChange({ target: { value: '۳' } } as ChangeEvent<HTMLInputElement>);
    });
    act(() => {
      result.current.onKeyDown({
        key: 'Enter',
        preventDefault: vi.fn(),
      } as unknown as KeyboardEvent<HTMLInputElement>);
    });

    expect(onPageChange).toHaveBeenCalledWith(3);
  });
});
