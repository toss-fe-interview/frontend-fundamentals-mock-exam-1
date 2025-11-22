import { useCallback, useMemo, useState } from 'react';
import { Border, ListHeader, NavigationBar, Spacing, Tab } from 'tosslib';
import { useSavingsProducts } from './hooks/useSavingsProducts';
import { useCalculatorForm } from './hooks/useCalculatorForm';
import { useProductManagement } from './hooks/useProductManagement';
import { InputSection, ProductList, CalculationResults } from './components';
import { calculateSavingsResults } from './utils';
import type { TabValue } from './types';

export function SavingsCalculatorPage() {
  const [currentTab, setCurrentTab] = useState<TabValue>('products');

  const { products, isLoading, error, refetch } = useSavingsProducts();

  const {
    targetAmount,
    monthlyPayment,
    savingPeriod,
    handleTargetAmountChange,
    handleMonthlyPaymentChange,
    handleSavingPeriodChange,
  } = useCalculatorForm();

  const { selectedProductId, selectedProduct, filteredProducts, recommendedProducts, handleProductSelect } =
    useProductManagement({
      products,
      monthlyPayment,
      savingPeriod,
    });

  const calculationResults = useMemo(() => {
    if (!selectedProduct) {
      return null;
    }
    return calculateSavingsResults(monthlyPayment, savingPeriod, targetAmount, selectedProduct.annualRate);
  }, [selectedProduct, monthlyPayment, savingPeriod, targetAmount]);

  const handleTabChange = useCallback((value: unknown) => {
    if (value === 'products' || value === 'results') {
      setCurrentTab(value);
    }
  }, []);

  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />

      <InputSection
        targetAmount={targetAmount}
        monthlyPayment={monthlyPayment}
        savingPeriod={savingPeriod}
        onTargetAmountChange={handleTargetAmountChange}
        onMonthlyPaymentChange={handleMonthlyPaymentChange}
        onSavingPeriodChange={handleSavingPeriodChange}
      />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={handleTabChange}>
        <Tab.Item value="products" selected={currentTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={currentTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {currentTab === 'products' && (
        <>
          <Spacing size={8} />
          <ProductList
            products={filteredProducts}
            selectedProductId={selectedProductId}
            isLoading={isLoading}
            error={error}
            onProductSelect={handleProductSelect}
            onRetry={refetch}
          />
        </>
      )}

      {currentTab === 'results' && (
        <>
          <Spacing size={8} />

          <CalculationResults results={calculationResults} />

          <Spacing size={8} />
          <Border height={16} />
          <Spacing size={8} />

          <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
          <Spacing size={12} />

          <ProductList
            products={recommendedProducts}
            selectedProductId={selectedProductId}
            isLoading={isLoading}
            error={error}
            onProductSelect={() => {}}
            onRetry={refetch}
            emptyMessage="조건에 맞는 추천 상품이 없습니다."
          />

          <Spacing size={40} />
        </>
      )}
    </>
  );
}
