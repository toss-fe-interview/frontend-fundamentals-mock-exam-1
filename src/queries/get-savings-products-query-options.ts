import { queryOptions } from '@tanstack/react-query';
import { getSavingsProducts } from 'remotes';

export const getSavingsProductsQueryOptions = () => {
  return queryOptions({
    queryKey: [getSavingsProducts.apiPath],
    queryFn: getSavingsProducts,
  });
};
