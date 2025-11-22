import { useSuspenseQuery } from '@tanstack/react-query';
import { http } from 'tosslib';
import type { SavingsProduct } from '../types';

export function useSavingsProducts() {
  const { data: products } = useSuspenseQuery({
    queryKey: ['savings-products'],
    queryFn: () => http.get<SavingsProduct[]>('/api/savings-products'),
  });

  return { products };
}
