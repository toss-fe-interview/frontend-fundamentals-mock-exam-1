import { NavigationBar, Spacing, Border, Tab, ListRow } from 'tosslib';
import { useSavingsProducts } from '../api/hooks/useSavingsProducts';
import { useSavingsStore } from '../store/useSavingsStore';
import { SavingsForm } from '../components/SavingsForm';
import { SavingsProductList } from '../components/SavingsProductList';
import { SavingsResultView } from '../components/SavingsResult';
import { filterProducts, getRecommendedProducts } from '../utils/savingsFilter';
import { calculateSavings } from '../utils/savingsCalculator';
import { useMemo } from 'react';

export function SavingsCalculatorPage() {
  const { data: products, isLoading, error } = useSavingsProducts();

  const { input, setTargetAmount, setMonthlyAmount, setTerm, selectedProduct, selectProduct, activeTab, setActiveTab } =
    useSavingsStore();

  const isValid = input.monthlyAmount > 0;

  const filteredProducts = useMemo(() => {
    if (!products) {
      return [];
    }
    return filterProducts(products, input);
  }, [products, input]);

  const calculationResult = useMemo(() => {
    if (!selectedProduct || !isValid) {
      return null;
    }
    return calculateSavings(input, selectedProduct);
  }, [input, selectedProduct, isValid]);

  const recommendedProducts = useMemo(() => {
    if (!products || !isValid) {
      return [];
    }
    return getRecommendedProducts(products, input);
  }, [products, input, isValid]);

  if (isLoading) {
    return (
      <>
        <NavigationBar title="적금 계산기" />
        <Spacing size={16} />
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="로딩 중..." />} />
      </>
    );
  }

  if (error) {
    return (
      <>
        <NavigationBar title="적금 계산기" />
        <Spacing size={16} />
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top={`에러: ${error.message}`} />} />
      </>
    );
  }

  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />

      <SavingsForm
        input={input}
        onTargetAmountChange={setTargetAmount}
        onMonthlyAmountChange={setMonthlyAmount}
        onTermChange={setTerm}
      />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => setActiveTab(value as 'products' | 'results')}>
        <Tab.Item value="products" selected={activeTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={activeTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {activeTab === 'products' ? (
        <SavingsProductList
          products={filteredProducts}
          selectedProductId={selectedProduct?.id ?? null}
          onSelectProduct={selectProduct}
        />
      ) : (
        <SavingsResultView
          hasSelectedProduct={Boolean(selectedProduct)}
          result={calculationResult}
          recommendedProducts={recommendedProducts}
          selectedProductId={selectedProduct?.id ?? null}
          onSelectProduct={selectProduct}
        />
      )}
    </>
  );
}
