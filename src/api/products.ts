import { useQuery } from '@tanstack/react-query';
import { apiClient } from './client';

interface Product {
  id: string;
  name: string;
  annualRate: number;
  availableTerms: number;
  maxMonthlyAmount: number;
  minMonthlyAmount: number;
}

export function useSavingsProductsQuery() {
  return useQuery({
    queryKey: ['prducts'],
    queryFn: () => apiClient.get<Product[]>('/api/savings-products'),
  });
}
