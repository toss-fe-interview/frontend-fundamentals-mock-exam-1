import { useState } from 'react';
import { Spacing, Tab } from 'tosslib';

import { ProductsTab } from './ProductsTab';
import { ResultsTab } from './ResultsTab';

import { TAB, TabItem, TabValue } from '../../types/Tab';

export function TabSection() {
  const [activeTab, setActiveTab] = useState<TabValue>('products');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const handleTabChange = (tab: string) => {
    if (tab === TAB.PRODUCTS || tab === TAB.RESULTS) {
      setActiveTab(tab);
    }
  };

  const handleProductIdChange = (productId: string) => {
    setSelectedProductId(productId);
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
