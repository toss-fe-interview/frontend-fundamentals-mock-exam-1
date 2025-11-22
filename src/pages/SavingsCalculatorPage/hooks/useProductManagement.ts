import { useState, useCallback, useMemo } from 'react';
import type { SavingsProduct } from '../types';
import { RECOMMENDED_PRODUCTS_COUNT } from '../constants';

interface UseProductManagementProps {
  products: SavingsProduct[];
  monthlyPayment: number;
  savingPeriod: number;
}

export const useProductManagement = ({ products, monthlyPayment, savingPeriod }: UseProductManagementProps) => {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const isMonthlyPaymentValid =
        monthlyPayment === 0 ||
        (monthlyPayment >= product.minMonthlyAmount && monthlyPayment <= product.maxMonthlyAmount);
      const isSavingPeriodValid = product.availableTerms === savingPeriod;
      return isMonthlyPaymentValid && isSavingPeriodValid;
    });
  }, [products, monthlyPayment, savingPeriod]);

  const selectedProduct = useMemo(() => {
    return products.find(product => product.id === selectedProductId);
  }, [products, selectedProductId]);

  const recommendedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => b.annualRate - a.annualRate).slice(0, RECOMMENDED_PRODUCTS_COUNT);
  }, [filteredProducts]);

  const handleProductSelect = useCallback((productId: string) => {
    setSelectedProductId(prev => (prev === productId ? null : productId));
  }, []);

  return {
    selectedProductId,
    selectedProduct,
    filteredProducts,
    recommendedProducts,
    handleProductSelect,
  };
};
