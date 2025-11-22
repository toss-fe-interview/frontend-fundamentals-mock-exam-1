import type { SavingsProduct } from '../types';
import { apiClient } from 'shared/api';

export async function getSavingProducts(): Promise<SavingsProduct[]> {
  const response = await apiClient.get<SavingsProduct[]>('/api/savings-products');
  return response;
}
