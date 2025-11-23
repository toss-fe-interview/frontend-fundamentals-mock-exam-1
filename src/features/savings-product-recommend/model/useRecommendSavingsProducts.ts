import { useGetSavingsProductList } from '@/features/savings-product-list/model/useGetSavingsProductList';

export const useRecommendSavingsProducts = () => {
  const products = useGetSavingsProductList();

  if (products === undefined) return [];
  return [...products].sort((a, b) => b.annualRate - a.annualRate).slice(0, 2);
};
