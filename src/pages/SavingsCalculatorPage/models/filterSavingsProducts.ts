import { SavingsProduct } from '../types/SavingsProduct';

export const filterProducts = ({
  products,
  monthlyAmount,
  savingTerms,
}: {
  products: SavingsProduct[];
  monthlyAmount?: number;
  savingTerms: number;
}) => {
  return products.filter(product => {
    const isMonthlyAmountFiltered =
      monthlyAmount === undefined ||
      (product.minMonthlyAmount <= monthlyAmount && product.maxMonthlyAmount >= monthlyAmount);

    const isSavingTermsFiltered = savingTerms === product.availableTerms;

    return isMonthlyAmountFiltered && isSavingTermsFiltered;
  });
};
