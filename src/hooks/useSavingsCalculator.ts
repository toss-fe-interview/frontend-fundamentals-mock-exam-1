import { useEffect, useMemo, useState } from 'react';
import type { SavingsProduct } from '../types/savings';
import {
  calculateSavingsResult,
  filterSavingsProducts,
  pickRecommendedProducts,
} from '../utils/savingsCalculator';
import { useSavingsProducts } from './useSavingsProducts';

export function useSavingsCalculator() {
  const { products, isLoading, errorMessage } = useSavingsProducts();

  const [goalAmount, setGoalAmount] = useState<number | null>(null);
  const [monthlyAmount, setMonthlyAmount] = useState<number | null>(null);
  const [term, setTerm] = useState<number>(12);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const filteredProducts = useMemo(
    () => filterSavingsProducts(products, monthlyAmount, term),
    [products, monthlyAmount, term],
  );

  const selectedProduct = useMemo<SavingsProduct | null>(
    () =>
      filteredProducts.find(product => product.id === selectedProductId) ?? null,
    [filteredProducts, selectedProductId]
  );

  const { finalAmount, diffFromGoal, recommendedMonthly } = useMemo(
    () =>
      calculateSavingsResult({
        selectedProduct,
        monthlyAmount,
        goalAmount,
        term,
      }),
    [selectedProduct, monthlyAmount, goalAmount, term],
  );

  const recommendedProducts = useMemo<SavingsProduct[]>(
    () => pickRecommendedProducts(filteredProducts),
    [filteredProducts],
  );

  useEffect(() => {
    if (
      selectedProductId != null &&
      !filteredProducts.some(product => product.id === selectedProductId)
    ) {
      setSelectedProductId(null);
    }
  }, [filteredProducts, selectedProductId]);

  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(prev => (prev === productId ? null : productId));
  };

  return {
    // 서버에서 가져온 원본 상태
    products,
    isLoading,
    errorMessage,

    // 입력 상태 (숫자 기준)
    goalAmount,
    monthlyAmount,
    term,

    // 입력 상태를 갱신하는 setter (페이지에서 파싱 후 호출)
    setGoalAmount,
    setMonthlyAmount,
    setTerm,

    // 선택 상태 및 핸들러
    selectedProductId,
    handleSelectProduct,

    // 계산 및 추천 관련 파생 값
    selectedProduct,
    finalAmount,
    diffFromGoal,
    recommendedMonthly,
    recommendedProducts,

    // 필터링된 상품 목록
    filteredProducts,
  };
}
