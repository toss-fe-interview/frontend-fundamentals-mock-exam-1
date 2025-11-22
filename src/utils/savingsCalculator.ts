import type { SavingsProduct } from '../types/savings';

export function filterSavingsProducts(
  products: SavingsProduct[],
  monthlyAmount: number | null,
  term: number,
): SavingsProduct[] {
  return products.filter(product => {
    if (
      monthlyAmount != null &&
      !(product.minMonthlyAmount < monthlyAmount &&
        monthlyAmount < product.maxMonthlyAmount)
    ) {
      return false;
    }

    if (product.availableTerms !== term) {
      return false;
    }

    return true;
  });
}

export type SavingsCalculationResult = {
  finalAmount: number | null;
  diffFromGoal: number | null;
  recommendedMonthly: number | null;
};

export function calculateSavingsResult(args: {
  selectedProduct: SavingsProduct | null;
  monthlyAmount: number | null;
  goalAmount: number | null;
  term: number;
}): SavingsCalculationResult {
  const { selectedProduct, monthlyAmount, goalAmount, term } = args;

  if (!selectedProduct || monthlyAmount == null) {
    return {
      finalAmount: null,
      diffFromGoal: null,
      recommendedMonthly: null,
    };
  }

  const annualRate = selectedProduct.annualRate / 100;
  const multiplier = term * (1 + annualRate * 0.5);

  const finalAmount = monthlyAmount * multiplier;

  if (goalAmount == null) {
    return {
      finalAmount,
      diffFromGoal: null,
      recommendedMonthly: null,
    };
  }

  const diffFromGoal = goalAmount - finalAmount;
  const recommendedMonthly = Math.round(goalAmount / multiplier / 1000) * 1000;

  return {
    finalAmount,
    diffFromGoal,
    recommendedMonthly,
  };
}

export function pickRecommendedProducts(
  filteredProducts: SavingsProduct[],
): SavingsProduct[] {
  return filteredProducts
    .slice()
    .sort((a, b) => b.annualRate - a.annualRate)
    .slice(0, 2);
}
