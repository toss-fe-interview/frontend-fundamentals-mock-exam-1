import { Border, NavigationBar, Spacing } from 'tosslib';
import { useEffect, useMemo, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import type { CalculationResult, FilterStatus, SavingsProduct, UserInput } from '../features/savings-calculator/types';
import { useSavingsProducts } from '../features/savings-calculator/hooks/useSavingsProducts';
import { getFilterStatus } from '../features/savings-calculator/domain/getFilterStatus';
import { filterProducts } from '../features/savings-calculator/domain/filterProducts';
import { getRecommendedProducts } from '../features/savings-calculator/domain/getRecommendedProducts';
import { calculateResult } from '../features/savings-calculator/domain/calculateResult';
import { SavingsInputSection } from '../features/savings-calculator/components/SavingsInputSection';
import { SavingsProductsPanel } from '../features/savings-calculator/components/SavingsProductsPanel';
import { SavingsCalculatorTabs } from '../features/savings-calculator/components/SavingsCalculatorTabs';
import { CalculationResultPanel } from '../features/savings-calculator/components/CalculationResultPanel';
import { SavingsCalculatorErrorFallback } from '../features/savings-calculator/components/SavingsCalculatorErrorFallback';

export function SavingsCalculatorPage() {
  const { products, isLoading, error, refetch } = useSavingsProducts();

  const [userInput, setUserInput] = useState<UserInput>({
    targetAmount: null,
    monthlyAmount: null,
    termMonths: 12,
  });
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'products' | 'calculation'>('products');
  const [showSelectionClearedNotice, setShowSelectionClearedNotice] = useState<boolean>(false);

  const filteredProducts: SavingsProduct[] = useMemo(() => filterProducts(products, userInput), [products, userInput]);
  const filterStatus: FilterStatus = useMemo(() => getFilterStatus(userInput), [userInput]);
  const recommendedProducts: SavingsProduct[] = useMemo(
    () => getRecommendedProducts(filteredProducts),
    [filteredProducts]
  );

  const selectedProduct: SavingsProduct | null = useMemo(() => {
    if (!selectedProductId) {
      return null;
    }
    const inFiltered = filteredProducts.find((p: SavingsProduct) => p.id === selectedProductId);
    if (inFiltered) {
      return inFiltered;
    }
    const inAll = products.find((p: SavingsProduct) => p.id === selectedProductId) ?? null;
    return inAll ?? null;
  }, [filteredProducts, products, selectedProductId]);

  const calculationResult: CalculationResult | null = useMemo(() => {
    const isCalculationTab = activeTab === 'calculation';
    const hasValidMonthly = typeof userInput.monthlyAmount === 'number' && (userInput.monthlyAmount as number) > 0;
    const hasValidTerm = typeof userInput.termMonths === 'number' && (userInput.termMonths as number) > 0;
    if (!isCalculationTab || !selectedProduct || !hasValidMonthly || !hasValidTerm) {
      return null;
    }
    return calculateResult(userInput, selectedProduct);
  }, [activeTab, selectedProduct, userInput]);

  useEffect(() => {
    if (!selectedProductId) {
      return;
    }
    const stillIncluded = filteredProducts.some((p: SavingsProduct) => p.id === selectedProductId);
    if (!stillIncluded) {
      setSelectedProductId(null);
      setShowSelectionClearedNotice(true);
    }
  }, [filteredProducts, selectedProductId]);

  const errors = useMemo(() => {
    const e: { targetAmount?: string; monthlyAmount?: string; termMonths?: string } = {};
    if (typeof userInput.targetAmount === 'number' && userInput.targetAmount <= 0) {
      e.targetAmount = '1원 이상 입력해 주세요.';
    }
    if (typeof userInput.monthlyAmount === 'number' && userInput.monthlyAmount <= 0) {
      e.monthlyAmount = '1원 이상 입력해 주세요.';
    }
    if (typeof userInput.termMonths === 'number' && userInput.termMonths <= 0) {
      e.termMonths = '1개월 이상 입력해 주세요.';
    }
    return e;
  }, [userInput]);

  const handleChangeUserInput = (next: UserInput) => {
    setUserInput(next);
  };

  const handleChangeSelection = (id: string | null) => {
    if (id === selectedProductId) {
      setSelectedProductId(null);
      return;
    }
    setSelectedProductId(id);
    setShowSelectionClearedNotice(false);
  };

  return (
    <ErrorBoundary FallbackComponent={SavingsCalculatorErrorFallback}>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <SavingsInputSection value={userInput} onChange={handleChangeUserInput} errors={errors} />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      {(() => {
        const tabItems = [
          { id: 'products' as const, label: '적금 상품' },
          { id: 'calculation' as const, label: '계산 결과' },
        ];
        return <SavingsCalculatorTabs items={tabItems} activeTabId={activeTab} onTabChange={setActiveTab} />;
      })()}

      {activeTab === 'products' ? (
        <SavingsProductsPanel
          products={filteredProducts}
          filterStatus={filterStatus}
          selectedProductId={selectedProductId}
          onChangeSelection={handleChangeSelection}
          isLoading={isLoading}
          error={error}
          onRetry={refetch}
          showSelectionClearedNotice={showSelectionClearedNotice}
        />
      ) : (
        <CalculationResultPanel
          userInput={userInput}
          selectedProduct={selectedProduct}
          calculationResult={calculationResult}
          recommendedProducts={recommendedProducts}
          selectedProductId={selectedProductId}
          onChangeSelection={handleChangeSelection}
          isProductsLoading={isLoading}
          productsError={error}
        />
      )}
    </ErrorBoundary>
  );
}
