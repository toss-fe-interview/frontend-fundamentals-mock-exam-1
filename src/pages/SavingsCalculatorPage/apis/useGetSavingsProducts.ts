import { useQuery } from '@tanstack/react-query';
import { http, isHttpError } from 'tosslib';
import { SavingsProduct } from '../types/SavingsProduct';

export function useGetSavingsProducts() {
  const query = useQuery({
    queryKey: ['getSavingsProduct'],
    queryFn: getSavingsProducts,
  });

  return {
    sortedProducts: query.data?.sort((a, b) => b.annualRate - a.annualRate),
    ...query,
  };
}

const getSavingsProducts = async () => {
  try {
    const response = await http.get<SavingsProduct[]>('/api/savings-products');
    return response;
  } catch (e) {
    if (isHttpError(e)) {
      console.log(e.message);
    }
    throw e;
  }
};
