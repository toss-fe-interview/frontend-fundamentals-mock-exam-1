import { useQuery } from '@tanstack/react-query';
import { Product } from 'types/product';
import { apiClient } from './client';

export function useSavingsProductsQuery() {
  return useQuery({
    queryKey: ['prducts'],
    queryFn: () => apiClient.get<Product[]>('/api/savings-products'),
  });
}
