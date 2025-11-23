import { useGetSavingsProducts } from '@/entities/savings-product/model/useGetSavingsProducts';
import { savingsInputAtom } from '@/features/savings-product-input/model/savingsInput.atoms';
import { useAtomValue } from 'jotai';

/** 적금 상품 전체 리스트에서 조건에 맞는 상품만 필터링 */
export const useGetSavingsProductList = () => {
  const { monthlyAmount, availableTerms } = useAtomValue(savingsInputAtom);

  const { data: savingProducts } = useGetSavingsProducts();

  if (monthlyAmount === null) return savingProducts;

  return savingProducts?.filter(
    product =>
      monthlyAmount > product.minMonthlyAmount &&
      monthlyAmount < product.maxMonthlyAmount &&
      availableTerms === product.availableTerms
  );
};
