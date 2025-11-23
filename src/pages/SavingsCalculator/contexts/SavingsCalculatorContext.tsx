import { createContext, useContext, useState, ReactNode } from 'react';
import { calculateSavingsResults, findProductById, filterProducts, getRecommendedProducts } from '../utils';
import { TAB_TYPE, type TabType, DEFAULT_SAVINGS_PERIOD } from '../constants';
import { useFetchSavingsProducts } from '../hooks';
import type { SavingsProduct } from '../types';

interface SavingsCalculatorContextValue {
  products: SavingsProduct[];
  loading: boolean;
  error: Error | null;

  targetAmount: number;
  setTargetAmount: (value: number) => void;

  monthlyDeposit: number;
  setMonthlyDeposit: (value: number) => void;

  savingsPeriod: number;
  setSavingsPeriod: (value: number) => void;

  selectedTab: TabType;
  setSelectedTab: (tab: TabType) => void;

  selectedProductId: string;
  setSelectedProductId: (id: string) => void;

  filteredProducts: SavingsProduct[];
  selectedProduct: SavingsProduct | null;
  calculations: {
    expectedAmount: number;
    difference: number;
    recommendedMonthly: number;
  } | null;

  recommendedProducts: SavingsProduct[];
}

const SavingsCalculatorContext = createContext<SavingsCalculatorContextValue | null>(null);

interface SavingsCalculatorProviderProps {
  children: ReactNode;
}

export function SavingsCalculatorProvider(props: SavingsCalculatorProviderProps) {
  const { children } = props;

  const { products, loading, error } = useFetchSavingsProducts(); // NOTE: 적금 상품 목록

  const [targetAmount, setTargetAmount] = useState(0); // NOTE: 목표 금액
  const [monthlyDeposit, setMonthlyDeposit] = useState(0); // NOTE: 월 납입액
  const [savingsPeriod, setSavingsPeriod] = useState(DEFAULT_SAVINGS_PERIOD); // NOTE: 저축 기간

  const [selectedTab, setSelectedTab] = useState<TabType>(TAB_TYPE.PRODUCTS); // NOTE: 선택된 탭

  const [selectedProductId, setSelectedProductId] = useState(''); // NOTE: 선택된 적금 상품 ID

  const filteredProducts = filterProducts(products, monthlyDeposit, savingsPeriod); // NOTE: 필터링된 적금 상품 목록
  const selectedProduct = findProductById(products, selectedProductId); // NOTE: 선택된 적금 상품
  const calculations = calculateSavingsResults(targetAmount, monthlyDeposit, savingsPeriod, selectedProduct); // NOTE:  계산 결과

  const recommendedProducts = getRecommendedProducts(filteredProducts); // NOTE: 추천 적금 상품 목록

  const contextValue = {
    products,
    loading,
    error,

    targetAmount,
    setTargetAmount,

    monthlyDeposit,
    setMonthlyDeposit,

    savingsPeriod,
    setSavingsPeriod,

    selectedTab,
    setSelectedTab,

    selectedProductId,
    setSelectedProductId,

    filteredProducts,
    selectedProduct,
    calculations,

    recommendedProducts,
  };

  return <SavingsCalculatorContext.Provider value={contextValue}>{children}</SavingsCalculatorContext.Provider>;
}

export function useSavingsCalculatorContext() {
  const context = useContext(SavingsCalculatorContext);

  if (!context) {
    throw new Error('useSavingsCalculatorContext must be used within SavingsCalculatorProvider');
  }

  return context;
}
