import { useState } from 'react';
import { Border, NavigationBar, Spacing, Tab } from 'tosslib';
import { CalculationResult } from '../domains/savings/components/CalculationResult';
import { InputSection } from '../domains/savings/components/InputSection';
import { ProductList } from '../domains/savings/components/ProductList';
import { DEFAULT_TERM, TOP_RECOMMENDATIONS_COUNT } from '../domains/savings/constants';
import { useSavingsProducts } from '../domains/savings/hooks/useSavingsProducts';
import type { TabType } from '../domains/savings/types';
import { filterProducts, getTopRecommendations } from '../domains/savings/utils/filters';

export function SavingsCalculatorPage() {
  const { products } = useSavingsProducts();

  const [targetAmount, setTargetAmount] = useState('');
  const [monthlyAmount, setMonthlyAmount] = useState('');
  const [savingsPeriod, setSavingsPeriod] = useState(DEFAULT_TERM);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('products');

  const filteredProducts = filterProducts(products, monthlyAmount, savingsPeriod);
  const selectedProduct = products.find(product => product.id === selectedProductId);
  const topRecommendations = getTopRecommendations(filteredProducts, TOP_RECOMMENDATIONS_COUNT);

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <InputSection
        targetAmount={targetAmount}
        monthlyAmount={monthlyAmount}
        savingsPeriod={savingsPeriod}
        onTargetAmountChange={setTargetAmount}
        onMonthlyAmountChange={setMonthlyAmount}
        onSavingsPeriodChange={setSavingsPeriod}
      />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => setActiveTab(value as TabType)}>
        <Tab.Item value="products" selected={activeTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={activeTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {activeTab === 'products' ? (
        <ProductList
          products={filteredProducts}
          selectedProductId={selectedProductId}
          onSelectProduct={setSelectedProductId}
        />
      ) : (
        <CalculationResult
          selectedProduct={selectedProduct}
          targetAmount={targetAmount}
          monthlyAmount={monthlyAmount}
          savingsPeriod={savingsPeriod}
          topRecommendations={topRecommendations}
          selectedProductId={selectedProductId}
          onSelectProduct={setSelectedProductId}
        />
      )}
    </>
  );
}
