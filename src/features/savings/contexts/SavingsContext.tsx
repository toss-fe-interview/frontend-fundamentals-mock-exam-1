import { createContext, useContext, ReactNode } from 'react';
import type { SavingsProduct } from '../types/savings';

/**
 * 적금 계산기 Context 값 타입
 * Context를 통해 제공되는 상태와 함수를 정의합니다.
 */
export interface SavingsContextValue {
  selectedProduct: SavingsProduct | null;
  onProductSelect: (product: SavingsProduct) => void;
}

const SavingsContext = createContext<SavingsContextValue | null>(null);

/**
 * 적금 계산기 Context Provider Props
 */
export interface SavingsProviderProps {
  children: ReactNode;
  selectedProduct: SavingsProduct | null;
  onProductSelect: (product: SavingsProduct) => void;
}

/**
 * 적금 계산기 Context Provider
 * 선택된 상품과 선택 핸들러를 제공합니다.
 */
export function SavingsProvider({ children, selectedProduct, onProductSelect }: SavingsProviderProps) {
  return <SavingsContext.Provider value={{ selectedProduct, onProductSelect }}>{children}</SavingsContext.Provider>;
}

/**
 * 적금 계산기 Context Hook
 * @throws Context가 Provider 밖에서 사용되면 에러 발생
 */
export function useSavingsContext(): SavingsContextValue {
  const context = useContext(SavingsContext);
  if (!context) {
    throw new Error('useSavingsContext must be used within SavingsProvider');
  }
  return context;
}
