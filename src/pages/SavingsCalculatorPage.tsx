import { CalculationResult, RecomendSavingsProducts, SavingsCalculator, SavingsProductItem } from 'components';
import { useSavingsProducts } from 'services';
import { Border, ListRow, Spacing, Tab } from 'tosslib';

export function SavingsCalculatorPage() {
  const {
    targetAmount,
    monthlyPayment,
    term,
    selectedProduct,
    selectedTab,
    handleTargetAmount,
    handleMonthlyPayment,
    handleTerm,
    changeTab,
    filteredProducts,
    largestAnnualRateProduct,
    selectProduct,
  } = useSavingsProducts();
  return (
    <>
      <SavingsCalculator
        targetAmount={targetAmount}
        monthlyPayment={monthlyPayment}
        term={term}
        onTargetAmount={handleTargetAmount}
        onMonthlyPayment={handleMonthlyPayment}
        onTerm={handleTerm}
      />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => changeTab(value)}>
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {selectedTab === 'products' &&
        filteredProducts.map(({ id, name, annualRate, minMonthlyAmount, maxMonthlyAmount, availableTerms }) => (
          <SavingsProductItem
            key={id}
            id={id}
            name={name}
            annualRate={annualRate}
            minMonthlyAmount={minMonthlyAmount}
            maxMonthlyAmount={maxMonthlyAmount}
            availableTerms={availableTerms}
            isSelected={selectedProduct?.id === id}
            onClick={() => selectProduct(id)}
          />
        ))}

      {selectedTab === 'results' && !selectedProduct && (
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
      )}

      {selectedTab === 'results' && selectedProduct && (
        <>
          <Spacing size={8} />
          <CalculationResult
            annualRate={selectedProduct.annualRate}
            monthlyPayment={monthlyPayment}
            term={term}
            targetAmount={targetAmount}
          />
          <Spacing size={8} />
          <Border height={16} />
          <Spacing size={8} />
          <RecomendSavingsProducts products={largestAnnualRateProduct} selectedProductId={selectedProduct.id} />
        </>
      )}
      <Spacing size={40} />
    </>
  );
}
