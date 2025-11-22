import { Border, ListRow, NavigationBar, Spacing, Tab } from 'tosslib';
import { useSavingProducts, useProductSelection, useSavingsCalculator, useTab } from 'features/saving-calculator/hooks';

import {
  InputSection,
  ProductList,
  CalculationResults,
  RecommendedProductList,
} from 'features/saving-calculator/components';
import { SavingCalculatorTab, SavingsProduct } from 'features/saving-calculator/types';

export function SavingsCalculatorPage() {
  const { selectedProduct, setSelectedProduct } = useProductSelection();
  const { filteredProducts, recommendedProducts, isLoading, error } = useSavingProducts();
  const { tabValue, setTabValue } = useTab();
  const { expectedAmount, difference, recommendedMonthlyPayment } = useSavingsCalculator(
    selectedProduct as SavingsProduct
  );

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <InputSection />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => setTabValue(value as SavingCalculatorTab)}>
        <Tab.Item value="products" selected={tabValue === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={tabValue === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {tabValue === 'products' && (
        <ProductList
          products={filteredProducts}
          selectedProductId={selectedProduct?.id}
          onSelectProduct={setSelectedProduct}
        />
      )}

      {tabValue === 'results' && (
        <>
          {!selectedProduct ? (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
          ) : (
            <>
              <Spacing size={8} />

              <CalculationResults
                expectedAmount={expectedAmount}
                difference={difference}
                recommendedMonthlyPayment={recommendedMonthlyPayment}
              />

              <RecommendedProductList products={recommendedProducts} selectedProductId={selectedProduct?.id} />
            </>
          )}
        </>
      )}
    </>
  );
}
