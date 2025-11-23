import { CalculationResult } from 'components/CalculationResult';
import { ProductList } from 'components/ProductList';
import { SavingInputForm } from 'components/SavingInputForm';
import { useSavingInputs } from 'hooks/useSavingInput';
import { useState } from 'react';
import { Border, NavigationBar, Spacing, Tab } from 'tosslib';
import { SavingsProduct } from 'types/savings';

export function SavingsCalculatorPage() {
  const [activeTab, setActiveTab] = useState<'products' | 'results'>('products');
  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);
  const savingInputs = useSavingInputs();

  const handleProductSelect = (product: SavingsProduct) => {
    setSelectedProduct(product);
  };

  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />
      <SavingInputForm savingInputs={savingInputs} /> {/* 적금 계산기 입력 폼 컴포넌트 */}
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
      {/* 탭별 컨텐츠 렌더링 */}
      {activeTab === 'products' && (
        <ProductList
          savingInputs={savingInputs}
          selectedProduct={selectedProduct}
          onProductSelect={handleProductSelect}
        />
      )}
      {activeTab === 'results' && (
        <CalculationResult
          savingInputs={savingInputs}
          selectedProduct={selectedProduct}
          onProductSelect={handleProductSelect}
        />
      )}
    </>
  );
}
