import { PublicProductsResponse } from '../types';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export const fetchPublicProducts = async (params?: {
  category?: string;
  condition?: string;
  search?: string;
}): Promise<PublicProductsResponse> => {
  const query = new URLSearchParams();
  if (params?.category && params.category !== 'All Categories') {
    query.set('category', params.category);
  }
  if (params?.condition && params.condition !== 'All') {
    query.set('condition', params.condition);
  }
  if (params?.search && params.search.trim()) {
    query.set('search', params.search.trim());
  }

  const qs = query.toString();
  const url = `${API_BASE_URL}/api/public/products${qs ? `?${qs}` : ''}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to load products (HTTP ${response.status})`);
  }

  const payload: PublicProductsResponse = await response.json();
  if (!payload.success) {
    throw new Error('Backend returned an unsuccessful response.');
  }

  return payload;
};
