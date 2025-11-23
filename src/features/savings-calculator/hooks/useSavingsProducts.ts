import { useQuery } from '@tanstack/react-query';
import type { SavingsProduct } from '../types';
import { fetchSavingsProducts } from '../api/fetchSavingsProducts';

export function useSavingsProducts() {
  const query = useQuery<SavingsProduct[], unknown>({
    queryKey: ['savings-products'],
    queryFn: fetchSavingsProducts,
    staleTime: 1000 * 60,
    retry: 1,
  });

  return {
    products: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
