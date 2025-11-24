import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { fetchSavingsProducts, getErrorMessage } from '../api/savingsProducts';
import type { SavingsGoal, SavingsProduct } from '../types/domain';
import { filterProductsByGoal } from '../utils/productFilter';

interface SavingsContextValue {
  products: SavingsProduct[];
  filteredProducts: SavingsProduct[];
  isLoading: boolean;
  error: string | null;
  savingsGoal: Partial<SavingsGoal>;
  selectedProductId: string | null;
  selectedProduct: SavingsProduct | null;
  handleGoalChange: (goal: Partial<SavingsGoal>) => void;
  handleSelectProduct: (productId: string) => void;
}

const SavingsContext = createContext<SavingsContextValue | null>(null);

/**
 * 적금 계산기 전역 상태를 제공하는 Context Provider
 *
 * 상품 목록 조회, 필터링, 선택 등의 상태를 관리하며,
 * 모든 하위 컴포넌트에서 useSavings Hook을 통해 접근할 수 있습니다.
 *
 * @example
 * <SavingsProvider>
 *   <App />
 * </SavingsProvider>
 */
export function SavingsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingsGoal, setSavingsGoal] = useState<Partial<SavingsGoal>>({
    targetAmount: 0,
    monthlyAmount: 0,
    savingPeriod: 12,
  });
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchSavingsProducts();
        setProducts(data);
      } catch (err) {
        const errorMessage = getErrorMessage(err);
        setError(errorMessage);

        if (import.meta.env.DEV) {
          console.error('Failed to fetch products:', err);
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return filterProductsByGoal(products, savingsGoal);
  }, [products, savingsGoal]);

  const selectedProduct = useMemo(() => {
    if (!selectedProductId) {
      return null;
    }
    return products.find(p => p.id === selectedProductId) ?? null;
  }, [products, selectedProductId]);

  const handleGoalChange = useCallback((newGoal: Partial<SavingsGoal>) => {
    setSavingsGoal(newGoal);
  }, []);

  const handleSelectProduct = useCallback((productId: string) => {
    setSelectedProductId(prevId => (prevId === productId ? null : productId));
  }, []);

  const value = useMemo(
    () => ({
      products,
      filteredProducts,
      isLoading,
      error,
      savingsGoal,
      selectedProductId,
      selectedProduct,
      handleGoalChange,
      handleSelectProduct,
    }),
    [
      products,
      filteredProducts,
      isLoading,
      error,
      savingsGoal,
      selectedProductId,
      selectedProduct,
      handleGoalChange,
      handleSelectProduct,
    ]
  );

  return <SavingsContext.Provider value={value}>{children}</SavingsContext.Provider>;
}

/**
 * 적금 계산기 전역 상태에 접근하는 Hook
 *
 * SavingsProvider 내부에서만 사용할 수 있으며,
 * 상품 목록, 필터링된 상품, 선택 상태 등에 접근합니다.
 *
 * @throws {Error} SavingsProvider 외부에서 호출 시
 * @returns 적금 상태 및 액션 함수들
 *
 * @example
 * function MyComponent() {
 *   const { products, handleGoalChange } = useSavings();
 *   // ...
 * }
 */
export function useSavings() {
  const context = useContext(SavingsContext);
  if (!context) {
    throw new Error('useSavings must be used within SavingsProvider');
  }
  return context;
}
