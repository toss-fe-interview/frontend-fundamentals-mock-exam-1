import { useEffect, useState } from 'react';
import { Border, Spacing, Tab } from 'tosslib';
import { Tab as TabT } from '../model/selectedTab.types';
import SavingsProductList from '@/features/savings-product-list/ui/SavingsProductList';
import { isSelectedTab } from '../model/selectedTab.typeGuard';
import SavingsProductCalculateResult from '@/features/savings-product-calculate-result/ui/SavingsProductCalculateResult';
import RecommendSavingsProducts from '@/features/savings-product-recommend/ui/RecommendSavingsProducts';
import { useAtomValue, useSetAtom } from 'jotai';
import { savingsInputAtom } from '@/features/savings-product-input/model/savingsInput.atoms';
import { selectedSavingsProductAtom } from '@/features/savings-product-select/model/selectedSavingsProduct.atom';

export default function SavingsCalculatorTabs() {
  const [selectedTab, setSelectedTab] = useState<TabT>('products');

  const setSelectedSavingsProduct = useSetAtom(selectedSavingsProductAtom);
  const { goalAmount, monthlyAmount, availableTerms } = useAtomValue(savingsInputAtom);

  const handleTabChange = (value: string) => {
    if (!isSelectedTab(value)) return;

    setSelectedTab(value);
  };

  /** 입력 변경 시 products 탭으로 복귀, 선택 상품 초기화 */
  useEffect(() => {
    setSelectedTab('products');
    setSelectedSavingsProduct(null);
  }, [goalAmount, monthlyAmount, availableTerms, setSelectedSavingsProduct]);

  return (
    <>
      <Tab onChange={handleTabChange}>
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {selectedTab === 'products' && <SavingsProductList />}

      {selectedTab === 'results' && (
        <>
          <Spacing size={8} />

          <SavingsProductCalculateResult />

          <Spacing size={8} />
          <Border height={16} />
          <Spacing size={8} />

          <RecommendSavingsProducts />

          <Spacing size={40} />
        </>
      )}
    </>
  );
}
