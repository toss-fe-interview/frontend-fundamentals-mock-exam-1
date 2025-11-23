import { ProductFilterOptions, SavingsProduct } from './product.types';

export function filterProducts(products: SavingsProduct[], filterOptions: ProductFilterOptions): SavingsProduct[] {
  const { monthlyAmount, savingsPeriod } = filterOptions;

  if (!monthlyAmount && !savingsPeriod) {
    return products;
  }

  return products.filter(product => {
    const monthlyAmountNum = Number(monthlyAmount);
    const monthlyAmountMatch =
      !monthlyAmount || (monthlyAmountNum >= product.minMonthlyAmount && monthlyAmountNum <= product.maxMonthlyAmount);

    const periodNum = Number(savingsPeriod);
    const periodMatch = !savingsPeriod || product.availableTerms === periodNum;

    return monthlyAmountMatch && periodMatch;
  });
}
