import { Border, NavigationBar, Spacing, Tab } from 'tosslib';
import { useEffect, useMemo, useState } from 'react';
import type { CalculationResult, FilterStatus, SavingsProduct, UserInput } from '../features/savings-calculator/types';
import { useSavingsProducts } from '../features/savings-calculator/hooks/useSavingsProducts';
import { getFilterStatus } from '../features/savings-calculator/domain/getFilterStatus';
import { filterProducts } from '../features/savings-calculator/domain/filterProducts';
import { getRecommendedProducts } from '../features/savings-calculator/domain/getRecommendedProducts';
import { calculateResult } from '../features/savings-calculator/domain/calculateResult';
import { SavingsInputSection } from '../features/savings-calculator/components/SavingsInputSection';
import { SavingsProductsPanel } from '../features/savings-calculator/components/SavingsProductsPanel';
import { CalculationResultPanel } from '../features/savings-calculator/components/CalculationResultPanel';

export function SavingsCalculatorPage() {
  const { products, isLoading, error, refetch } = useSavingsProducts();

  const [userInput, setUserInput] = useState<UserInput>({
    targetAmount: null,
    monthlyAmount: null,
    termMonths: 12,
  });
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'products' | 'calculation'>('products');
  const [showSelectionClearedNotice, setShowSelectionClearedNotice] = useState<boolean>(false);

  const filteredProducts: SavingsProduct[] = useMemo(() => filterProducts(products, userInput), [products, userInput]);
  const filterStatus: FilterStatus = useMemo(() => getFilterStatus(userInput), [userInput]);
  const recommendedProducts: SavingsProduct[] = useMemo(
    () => getRecommendedProducts(filteredProducts),
    [filteredProducts]
  );

  const selectedProduct: SavingsProduct | null = useMemo(() => {
    if (!selectedProductId) {
      return null;
    }
    const inFiltered = filteredProducts.find((p: SavingsProduct) => p.id === selectedProductId);
    if (inFiltered) {
      return inFiltered;
    }
    const inAll = products.find((p: SavingsProduct) => p.id === selectedProductId) ?? null;
    return inAll ?? null;
  }, [filteredProducts, products, selectedProductId]);

  const calculationResult: CalculationResult | null = useMemo(() => {
    const isCalculationTab = activeTab === 'calculation';
    const hasValidMonthly = typeof userInput.monthlyAmount === 'number' && (userInput.monthlyAmount as number) > 0;
    const hasValidTerm = typeof userInput.termMonths === 'number' && (userInput.termMonths as number) > 0;
    if (!isCalculationTab || !selectedProduct || !hasValidMonthly || !hasValidTerm) {
      return null;
    }
    return calculateResult(userInput, selectedProduct);
  }, [activeTab, selectedProduct, userInput]);

  useEffect(() => {
    if (!selectedProductId) {
      return;
    }
    const stillIncluded = filteredProducts.some((p: SavingsProduct) => p.id === selectedProductId);
    if (!stillIncluded) {
      setSelectedProductId(null);
      setShowSelectionClearedNotice(true);
    }
  }, [filteredProducts, selectedProductId]);

  const errors = useMemo(() => {
    const e: { targetAmount?: string; monthlyAmount?: string; termMonths?: string } = {};
    if (typeof userInput.targetAmount === 'number' && userInput.targetAmount <= 0) {
      e.targetAmount = '1원 이상 입력해 주세요.';
    }
    if (typeof userInput.monthlyAmount === 'number' && userInput.monthlyAmount <= 0) {
      e.monthlyAmount = '1원 이상 입력해 주세요.';
    }
    if (typeof userInput.termMonths === 'number' && userInput.termMonths <= 0) {
      e.termMonths = '1개월 이상 입력해 주세요.';
    }
    return e;
  }, [userInput]);

  const handleChangeUserInput = (next: UserInput) => {
    setUserInput(next);
  };

  const handleChangeSelection = (id: string | null) => {
    if (id === selectedProductId) {
      setSelectedProductId(null);
      return;
    }
    setSelectedProductId(id);
    setShowSelectionClearedNotice(false);
  };

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <SavingsInputSection value={userInput} onChange={handleChangeUserInput} errors={errors} />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab
        onChange={(v: string) => {
          const tab = v as 'products' | 'calculation';
          if (tab === 'products' || tab === 'calculation') {
            setActiveTab(tab);
          }
        }}
      >
        <Tab.Item value="products" selected={activeTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={activeTab === 'calculation'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {activeTab === 'products' ? (
        <SavingsProductsPanel
          products={filteredProducts}
          filterStatus={filterStatus}
          selectedProductId={selectedProductId}
          onChangeSelection={handleChangeSelection}
          isLoading={isLoading}
          error={error}
          onRetry={refetch}
          showSelectionClearedNotice={showSelectionClearedNotice}
        />
      ) : (
        <CalculationResultPanel
          userInput={userInput}
          selectedProduct={selectedProduct}
          calculationResult={calculationResult}
          recommendedProducts={recommendedProducts}
          selectedProductId={selectedProductId}
          onChangeSelection={handleChangeSelection}
          isProductsLoading={isLoading}
          productsError={error}
        />
      )}

      {/* 아래는 계산 결과 탭 내용이에요. 계산 결과 탭을 구현할 때 주석을 해제해주세요. */}
      {/* <Spacing size={8} />

      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`1,000,000원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="목표 금액과의 차이"
            topProps={{ color: colors.grey600 }}
            bottom={`-500,000원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="추천 월 납입 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`100,000원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      <ListRow
        contents={
          <ListRow.Texts
            type="3RowTypeA"
            top={'기본 정기적금'}
            topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
            middle={`연 이자율: 3.2%`}
            middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
            bottom={`100,000원 ~ 500,000원 | 12개월`}
            bottomProps={{ fontSize: 13, color: colors.grey600 }}
          />
        }
        onClick={() => {}}
      />
      <ListRow
        contents={
          <ListRow.Texts
            type="3RowTypeA"
            top={'고급 정기적금'}
            topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
            middle={`연 이자율: 2.8%`}
            middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
            bottom={`50,000원 ~ 1,000,000원 | 24개월`}
            bottomProps={{ fontSize: 13, color: colors.grey600 }}
          />
        }
        onClick={() => {}}
      />

      <Spacing size={40} /> */}

      {/* 아래는 사용자가 적금 상품을 선택하지 않고 계산 결과 탭을 선택했을 때 출력해주세요. */}
      {/* <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} /> */}
    </>
  );
}
