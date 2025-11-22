import { Border, colors, ListRow, NavigationBar, Spacing, Tab } from 'tosslib';
import { CalculationResultTab } from '../components/CalculationResultTab';
import { ProductListTab } from '../components/ProductListTab';
import { SavingPlanInput } from '../components/SavingPlanInput';
import { useSavingsCalculator } from '../hooks/useSavingsCalculator';

export function SavingsCalculatorPage() {
  const {
    selectedTab,
    setSelectedTab,
    goalAmount,
    setGoalAmount,
    monthlyAmount,
    setMonthlyAmount,
    term,
    setTerm,
    selectedProduct,
    setSelectedProduct,
    filteredProducts,
    calculationResults,
    recommendedProducts,
    error,
  } = useSavingsCalculator();

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <SavingPlanInput
        goalAmount={goalAmount}
        monthlyAmount={monthlyAmount}
        term={term}
        onGoalAmountChange={setGoalAmount}
        onMonthlyAmountChange={setMonthlyAmount}
        onTermChange={setTerm}
      />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => setSelectedTab(value as 'products' | 'results')}>
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {error ? (
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top={error || ''} topProps={{ color: colors.red600 }} />} />
      ) : (
        <>
          {selectedTab === 'products' && (
            <ProductListTab
              filteredProducts={filteredProducts}
              selectedProduct={selectedProduct}
              onProductSelect={setSelectedProduct}
            />
          )}

          {selectedTab === 'results' && (
            <CalculationResultTab
              selectedProduct={selectedProduct}
              calculationResults={calculationResults}
              recommendedProducts={recommendedProducts}
              onProductSelect={setSelectedProduct}
            />
          )}
        </>
      )}
    </>
  );
}
