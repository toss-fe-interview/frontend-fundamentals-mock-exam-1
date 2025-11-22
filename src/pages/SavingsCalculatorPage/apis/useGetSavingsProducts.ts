import { useQuery } from '@tanstack/react-query';
import { http, isHttpError } from 'tosslib';
import { SavingsProduct } from '../types/SavingsProduct';

export function useGetSavingsProducts() {
  const query = useQuery({
    queryKey: ['getSavingsProduct'],
    queryFn: getSavingsProducts,
  });

  return {
    // TODO: 프로덕트 연이자율 높은 순으로 정렬
    sortedProducts: query.data,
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
