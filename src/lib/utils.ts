import { ApiError } from '@/types/api.types';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export const parseError = (err: unknown): ApiError => {
  // Axios error
  if (err && typeof err === 'object' && 'response' in err) {
    const axiosError = err as {
      response?: {
        status: number;
        data?: { message?: string; error?: string, code: number, success: boolean };
      };
      message: string;
    };

    return {
      message:
        axiosError.response?.data?.message ||
        axiosError.response?.data?.error ||
        axiosError.message ||
        'An unexpected error occurred',
      success: axiosError.response?.data?.success || false,
      code: axiosError.response?.data?.code || 500,
    };
  }

  // Standard Error
  if (err instanceof Error) {
    return {
      message: err.message,
    };
  }

  // Unknown error
  return {
    message: 'An unexpected error occurred',
  };
};