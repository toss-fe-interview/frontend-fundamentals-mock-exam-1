import { useEffect, useMemo, useState } from 'react';
import { useSavingsProducts } from './useSavingsProducts';

export function useSavingsCalculator() {
  const { products, isLoading, errorMessage } = useSavingsProducts();

  const [goalAmount, setGoalAmount] = useState<number | null>(null);
  const [monthlyAmount, setMonthlyAmount] = useState<number | null>(null);
  const [term, setTerm] = useState<number>(12);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const filteredProducts = useMemo(
    () =>
      products.filter(product => {
        if (
          monthlyAmount != null &&
          !(product.minMonthlyAmount < monthlyAmount && monthlyAmount < product.maxMonthlyAmount)
        ) {
          return false;
        }

        if (product.availableTerms !== term) {
          return false;
        }

        return true;
      }),
    [products, monthlyAmount, term]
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

    // 필터링된 상품 목록
    filteredProducts,
  };
}
