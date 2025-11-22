import { Suspense, useState, useMemo } from 'react';
import { Border, ListRow, NavigationBar, SelectBottomSheet, Spacing, Tab, TextField } from 'tosslib';
import { ProductList } from 'entities/savings/ui/ProductList';
import { CalculationResult } from 'entities/savings/ui/CalculationResult';
import { useSavingsForm } from 'features/savings/model/useSavingsForm';
import { useFilteredProducts } from 'features/savings/model/useFilteredProducts';

export function SavingsCalculatorPage() {
  const { formState, handleTargetAmountChange, handleMonthlyAmountChange, handleSavingPeriodChange } = useSavingsForm();

  const filteredProducts = useFilteredProducts(formState.monthlyAmount, formState.savingPeriod);

  // 선택된 적금 상품 ID 상태
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // 선택된 탭 상태
  const [selectedTab, setSelectedTab] = useState<'products' | 'results'>('products');

  /**
   * 적금 상품 선택 핸들러
   * 같은 상품을 다시 클릭하면 선택 해제됩니다.
   */
  const handleProductSelect = (productId: string) => {
    setSelectedProductId(prev => (prev === productId ? null : productId));
  };

  /**
   * 탭 변경 핸들러
   */
  const handleTabChange = (tab: string) => {
    setSelectedTab(tab as 'products' | 'results');
  };

  // 선택된 상품 객체 찾기
  const selectedProduct = useMemo(() => {
    if (!selectedProductId) {
      return null;
    }

    return filteredProducts.find(product => product.id === selectedProductId) || null;
  }, [selectedProductId, filteredProducts]);

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={formState.targetAmount}
        onChange={handleTargetAmountChange}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={formState.monthlyAmount}
        onChange={handleMonthlyAmountChange}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={formState.savingPeriod}
        onChange={handleSavingPeriodChange}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={handleTabChange}>
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {selectedTab === 'products' ? (
        <Suspense fallback={<ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품 목록을 불러오는 중..." />} />}>
          <ProductList
            products={filteredProducts}
            selectedProductId={selectedProductId}
            onProductSelect={handleProductSelect}
          />
        </Suspense>
      ) : (
        <CalculationResult
          selectedProduct={selectedProduct}
          targetAmount={formState.targetAmount}
          monthlyAmount={formState.monthlyAmount}
          savingPeriod={formState.savingPeriod}
          filteredProducts={filteredProducts}
          selectedProductId={selectedProductId}
          onProductSelect={handleProductSelect}
        />
      )}
    </>
  );
}
