import { useState } from 'react';
import { Border, NavigationBar, Spacing, Tab } from 'tosslib';
import ProductList from './components/ProductList';
import ProductFilter from './components/ProductFilter';
import { Filter, SavingsProduct } from './types';
import ResultList from './components/ResultList';

export function SavingsCalculatorPage() {
  const [filter, setFilter] = useState<Filter>({
    targetAmount: 0,
    monthlyPayment: 0,
    term: 12,
  });
  const [selectedTab, setSelectedTab] = useState<string | null>('products');
  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | undefined>(undefined);
  const [recommendedProducts, setRecommendedProducts] = useState<SavingsProduct[]>([]);

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <ProductFilter filter={filter} setFilter={setFilter} />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab
        onChange={value => {
          setSelectedTab(value);
        }}
      >
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {selectedTab === 'products' && (
        <ProductList
          filter={filter}
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
          setRecommendedProducts={setRecommendedProducts}
        />
      )}
      {selectedTab === 'results' && (
        <ResultList filter={filter} selectedProduct={selectedProduct} recommendedProducts={recommendedProducts} />
      )}

      {/* 아래는 사용자가 적금 상품을 선택하지 않고 계산 결과 탭을 선택했을 때 출력해주세요. */}
      {/* <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} /> */}
    </>
  );
}
