import type { SavingsProduct } from '../types';

export function filterProducts(
  products: SavingsProduct[],
  monthlyAmount: string,
  savingsPeriod: number
): SavingsProduct[] {
  return products.filter(product => {
    const amount = Number(monthlyAmount);

    if (!monthlyAmount || amount === 0) {
      return product.availableTerms === savingsPeriod;
    }

    const isAmountInRange = amount >= product.minMonthlyAmount && amount <= product.maxMonthlyAmount;
    const isTermMatch = product.availableTerms === savingsPeriod;

    return isAmountInRange && isTermMatch;
  });
}

export function getTopRecommendations(products: SavingsProduct[], count: number): SavingsProduct[] {
  return [...products].sort((a, b) => b.annualRate - a.annualRate).slice(0, count);
}
