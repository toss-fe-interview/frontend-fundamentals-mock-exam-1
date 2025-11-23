import { useQuery } from '@tanstack/react-query';
import { getSavingsProducts } from '../api/getSavingsProducts';

export const useGetSavingsProducts = () => {
  const { data } = useQuery({
    queryKey: ['saving-product'],
    queryFn: () => getSavingsProducts(),
    // TODO: 데이터 에러 처리 추가 필요
  });

  return { data };
};
