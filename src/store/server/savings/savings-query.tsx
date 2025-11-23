import { useQuery } from '@tanstack/react-query';
import { getSavingsProducts } from './savings-api';
import type { SavingsProductParams } from './savings-type';

export const queryKey = {
  prefix: 'savings',
  savingsProducts: (params?: SavingsProductParams) => [queryKey.prefix, 'savings-products', params],
};
export const useSavingsProducts = (params?: SavingsProductParams) => {
  return useQuery({
    queryKey: queryKey.savingsProducts(params),
    queryFn: () => getSavingsProducts(params),
  });
};
