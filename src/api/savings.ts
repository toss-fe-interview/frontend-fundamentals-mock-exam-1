import { apiClient } from './client';
import type { SavingsProduct } from '../features/savings/types';

export const SavingsApi = {
  getProducts(): Promise<SavingsProduct[]> {
    return apiClient.get<SavingsProduct[]>('/api/savings-products');
  },
};
