import { useQuery } from '@tanstack/react-query';
import { getSavingsProducts } from '../../api/getSavingsProducts';

export const useGetSavingsProducts = () => {
  const { data } = useQuery({
    queryKey: ['saving-product'],
    queryFn: () => getSavingsProducts(),
  });

  return { data };
};
