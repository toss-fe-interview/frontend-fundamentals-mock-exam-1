import { useGetSavingsProductList } from '@/features/savings-product-list/model/useGetSavingsProductList';

/**
 * 추천 상품 리스트 반환 훅
 *
 * - 연 이자율 내림차순으로 최대 2개 반환
 */
export const useRecommendSavingsProducts = () => {
  const products = useGetSavingsProductList();

  if (products === undefined) return [];
  return [...products].sort((a, b) => b.annualRate - a.annualRate).slice(0, 2);
};
