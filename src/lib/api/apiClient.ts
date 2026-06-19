import { isAxiosError } from 'axios';
import { axiosInstance } from './axiosInstance';
import type { ApiErrorBody } from './types';

function toApiError(error: unknown): Error {
  if (isAxiosError<ApiErrorBody>(error)) {
    return new Error(error.response?.data?.message ?? error.message);
  }
  return error instanceof Error ? error : new Error('خطای ناشناخته');
}

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toApiError(error)),
);

export const apiClient = axiosInstance;
