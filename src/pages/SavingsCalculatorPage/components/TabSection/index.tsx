import { useState } from 'react';
import { css } from '@emotion/react';
import { Border, colors, Spacing, Tab, Text } from 'tosslib';

import { ProductsTab } from './ProductsTab';
import { ResultsTab } from './ResultsTab';

import { useGetSavingsProducts } from '../../apis/useGetSavingsProducts';
import { TAB, TabItem, TabValue } from '../../types/Tab';
import { ProductRow } from './ProductRow';

export function TabSection() {
  const [activeTab, setActiveTab] = useState<TabValue>('products');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const { data: products } = useGetSavingsProducts();
  const selectedProduct = products?.find(product => product.id === selectedProductId);

  const handleTabChange = (tab: string) => {
    if (tab === TAB.PRODUCTS || tab === TAB.RESULTS) {
      setActiveTab(tab);
    }
  };

  const handleProductIdChange = (productId: string) => {
    if (productId === selectedProductId) {
      setSelectedProductId(null);
    } else {
      setSelectedProductId(productId);
    }
  };

  const tabList: TabItem[] = [
    {
      label: '적금 상품',
      value: 'products',
      component: <ProductsTab selectedProductId={selectedProductId} onProductIdChange={handleProductIdChange} />,
    },
    {
      label: '계산 결과',
      value: 'results',
      component: <ResultsTab selectedProductId={selectedProductId} onProductIdChange={handleProductIdChange} />,
    },
  ];

  return (
    <>
      <Spacing size={16} />
      <div
        css={css`
          padding-left: 24px;
          padding-right: 24px;
        `}
      >
        <Text fontSize={16} fontWeight="bold" color={colors.grey900}>
          선택한 상품
        </Text>
      </div>
      {selectedProduct ? (
        <ProductRow product={selectedProduct} />
      ) : (
        <div
          css={css`
            padding: 24px;
          `}
        >
          -
        </div>
      )}
      <Border height={16} />

      <Spacing size={8} />

      <Tab onChange={handleTabChange}>
        {tabList.map(tab => (
          <Tab.Item key={tab.value} value={tab.value} selected={activeTab === tab.value}>
            {tab.label}
          </Tab.Item>
        ))}
      </Tab>

      {tabList.find(tab => tab.value === activeTab)?.component ?? null}
    </>
  );
}
