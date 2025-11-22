import { useState } from 'react';
import { useSavingsCalculator } from '../hooks/useSavingsCalculator';
import { SavingsCalculatorHeader } from '../components/SavingsCalculatorHeader';
import { ProductsTab } from '../components/ProductsTab';
import { ResultsTab } from '../components/ResultsTab';

export function SavingsCalculatorPage() {
  const [activeTab, setActiveTab] = useState<'products' | 'results'>('products');
  const {
    isLoading,
    errorMessage,
    goalAmount,
    monthlyAmount,
    term,
    setGoalAmount,
    setMonthlyAmount,
    setTerm,
    selectedProductId,
    handleSelectProduct,
    selectedProduct,
    finalAmount,
    diffFromGoal,
    recommendedMonthly,
    recommendedProducts,
    filteredProducts,
  } = useSavingsCalculator();

  return (
    <>
      <SavingsCalculatorHeader
        goalAmount={goalAmount}
        monthlyAmount={monthlyAmount}
        term={term}
        activeTab={activeTab}
        onChangeGoalAmount={setGoalAmount}
        onChangeMonthlyAmount={setMonthlyAmount}
        onChangeTerm={setTerm}
        onChangeTab={setActiveTab}
      />

      {activeTab === 'products' && (
        <ProductsTab
          isLoading={isLoading}
          errorMessage={errorMessage}
          filteredProducts={filteredProducts}
          selectedProductId={selectedProductId}
          onSelectProduct={handleSelectProduct}
        />
      )}

      {activeTab === 'results' && (
        <ResultsTab
          selectedProduct={selectedProduct}
          finalAmount={finalAmount}
          diffFromGoal={diffFromGoal}
          recommendedMonthly={recommendedMonthly}
          recommendedProducts={recommendedProducts}
          selectedProductId={selectedProductId}
          onSelectProduct={handleSelectProduct}
        />
      )}
    </>
  );
}
