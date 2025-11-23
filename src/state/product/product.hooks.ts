import { useMemo, useState } from 'react';
import { useFetch } from 'hooks/useFetch';
import { useInput } from 'hooks/useInput';
import { SavingsProduct } from './product.types';
import {
  calculateExpectedAmount,
  calculateDifference,
  calculateRecommendedMonthlyAmount,
} from 'utils/savingsCalculations';

export function useProducts() {
  const { data, loading, error } = useFetch<SavingsProduct[]>('/api/savings-products');

  return {
    products: data ?? [],
    loading,
    error,
  };
}

import { filterProducts } from './product.utils';

export function useProductsWithFilter() {
  const numericTransformer = (value: string) => value.replace(/[^0-9]/g, '');

  const targetAmount = useInput('', numericTransformer);
  const monthlyAmount = useInput('', numericTransformer);
  const savingsPeriod = useInput('');

  const { products: allProducts, loading, error } = useProducts();

  const filteredProducts = useMemo(() => {
    return filterProducts(allProducts, {
      monthlyAmount: monthlyAmount.value,
      savingsPeriod: savingsPeriod.value,
    });
  }, [allProducts, monthlyAmount.value, savingsPeriod.value]);

  return {
    products: filteredProducts,
    loading,
    error,
    inputs: {
      targetAmount,
      monthlyAmount,
      savingsPeriod,
    },
  };
}

interface UseSavingsCalculatorParams {
  products: SavingsProduct[];
  targetAmount: string;
  monthlyAmount: string;
  savingsPeriod: string;
}

interface CalculationResults {
  expectedAmount: number;
  difference: number;
  recommendedMonthly: number;
}

export function useSavingsCalculator({
  products,
  targetAmount,
  monthlyAmount,
  savingsPeriod,
}: UseSavingsCalculatorParams) {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const selectedProduct = useMemo(() => {
    return products.find(p => p.id === selectedProductId);
  }, [products, selectedProductId]);

  const calculationResults = useMemo((): CalculationResults | null => {
    if (!selectedProduct || !savingsPeriod || !targetAmount) {
      return null;
    }

    const period = Number(savingsPeriod);
    const target = Number(targetAmount);
    const monthly = Number(monthlyAmount) || 0;
    const rate = selectedProduct.annualRate / 100;

    const expectedAmount = calculateExpectedAmount(monthly, period, rate);
    const difference = calculateDifference(target, expectedAmount);
    const recommendedMonthly = calculateRecommendedMonthlyAmount(target, period, rate);

    return {
      expectedAmount,
      difference,
      recommendedMonthly,
    };
  }, [selectedProduct, savingsPeriod, targetAmount, monthlyAmount]);

  const recommendedProducts = useMemo(() => {
    return [...products].sort((a, b) => b.annualRate - a.annualRate).slice(0, 2);
  }, [products]);

  return {
    selectedProductId,
    setSelectedProductId,
    selectedProduct,
    calculationResults,
    recommendedProducts,
  };
}
