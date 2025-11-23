import { useGetSavingsProducts } from '@/entities/savings-product/model/queries/useGetSavingsProducts';
import { savingsInputAtom } from '@/features/savings-product-input/model/savingsInput.atoms';
import { useAtomValue } from 'jotai';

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
