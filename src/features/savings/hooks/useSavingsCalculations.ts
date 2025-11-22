import { useMemo } from 'react';
import { calculateExpectedAmount, calculateDifference, calculateRecommendedMonthlyAmount } from '../utils/calculator';
import { getTopRatedProducts } from '../utils/filter';
import { SAVINGS_CONSTANTS } from '../utils/constants';
import type { SavingsProduct, SavingsPeriod } from '../types/savings';

interface UseSavingsCalculationsParams {
  targetAmount: number;
  monthlyAmount: number;
  selectedPeriod: SavingsPeriod;
  selectedProduct: SavingsProduct | null;
  filteredProducts: SavingsProduct[];
}

interface SavingsCalculations {
  expectedAmount: number;
  difference: number;
  recommendedAmount: number;
  topProducts: SavingsProduct[];
}

/**
 * 적금 계산 결과를 반환하는 Hook
 * 선택한 상품에 대한 계산 결과와 추천 상품을 계산합니다.
 */
export function useSavingsCalculations({
  targetAmount,
  monthlyAmount,
  selectedPeriod,
  selectedProduct,
  filteredProducts,
}: UseSavingsCalculationsParams): SavingsCalculations | null {
  return useMemo(() => {
    if (!selectedProduct) {
      return null;
    }

    const expectedAmount = calculateExpectedAmount(monthlyAmount, selectedPeriod, selectedProduct.annualRate);
    const difference = calculateDifference(targetAmount, expectedAmount);
    const recommendedAmount = calculateRecommendedMonthlyAmount(
      targetAmount,
      selectedPeriod,
      selectedProduct.annualRate
    );
    const topProducts = getTopRatedProducts(filteredProducts, SAVINGS_CONSTANTS.RECOMMENDED_PRODUCTS_COUNT);

    return {
      expectedAmount,
      difference,
      recommendedAmount,
      topProducts,
    };
  }, [targetAmount, monthlyAmount, selectedPeriod, selectedProduct, filteredProducts]);
}
