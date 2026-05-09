'use client';

import axios, { AxiosError } from 'axios';
import { createSupabaseBrowserClient } from '@/lib/supabase/browser';
import type { ApiError } from '@/types';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

apiClient.interceptors.request.use(async (config) => {
  const supabase = createSupabaseBrowserClient();
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body && body.success === true) {
      response.data = body.data;
    }
    return response;
  },
  (error: AxiosError<{ success: false; error: ApiError }>) => {
    const apiError: ApiError = error.response?.data?.error ?? {
      code: 'NETWORK_ERROR',
      message: error.message,
    };
    return Promise.reject(apiError);
  },
);

export { apiClient };
