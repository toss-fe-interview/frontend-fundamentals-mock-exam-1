import { useState, useCallback } from 'react';
import { useSavingsForm } from './useSavingsForm';
import { useSavingsProducts } from './useSavingsProducts';
import { useFilteredProducts } from './useFilteredProducts';
import type { SavingsProduct, TabValue } from '../types/savings';

/**
 * 적금 계산기 상태 관리 Hook
 * 폼 상태, 상품 목록, 필터링, 탭 상태를 통합 관리합니다.
 */
export function useSavingsCalculator() {
  const formState = useSavingsForm();
  const { products } = useSavingsProducts();
  const [activeTab, setActiveTab] = useState<TabValue>('products');
  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);

  const filteredProducts = useFilteredProducts({
    products,
    monthlyAmount: formState.monthlyAmount,
    selectedPeriod: formState.selectedPeriod,
  });

  const handleProductSelect = useCallback((product: SavingsProduct) => {
    setSelectedProduct(product);
  }, []);

  return {
    formState,
    products,
    filteredProducts,
    activeTab,
    setActiveTab,
    selectedProduct,
    handleProductSelect,
  };
}
