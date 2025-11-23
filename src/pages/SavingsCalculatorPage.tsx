import { Assets, Border, colors, ListRow, NavigationBar, SelectBottomSheet, Spacing, Tab, TextField } from 'tosslib';
import { useEffect, useMemo, useState } from 'react';
import type { CalculationResult, FilterStatus, SavingsProduct, UserInput } from '../features/savings-calculator/types';
import { useSavingsProducts } from '../features/savings-calculator/hooks/useSavingsProducts';
import { getFilterStatus } from '../features/savings-calculator/domain/getFilterStatus';
import { filterProducts } from '../features/savings-calculator/domain/filterProducts';
import { getRecommendedProducts } from '../features/savings-calculator/domain/getRecommendedProducts';
import { calculateResult } from '../features/savings-calculator/domain/calculateResult';

export function SavingsCalculatorPage() {
  const { products, isLoading, error } = useSavingsProducts();

  const [userInput] = useState<UserInput>({
    targetAmount: null,
    monthlyAmount: null,
    termMonths: null,
  });
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'products' | 'calculation'>('products');
  const [showSelectionClearedNotice, setShowSelectionClearedNotice] = useState<boolean>(false);

  const filterStatus: FilterStatus = useMemo(() => getFilterStatus(userInput), [userInput]);
  const filteredProducts: SavingsProduct[] = useMemo(() => filterProducts(products, userInput), [products, userInput]);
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

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField label="목표 금액" placeholder="목표 금액을 입력하세요" suffix="원" />
      <Spacing size={16} />
      <TextField label="월 납입액" placeholder="희망 월 납입액을 입력하세요" suffix="원" />
      <Spacing size={16} />
      <SelectBottomSheet label="저축 기간" title="저축 기간을 선택해주세요" value={12} onChange={() => {}}>
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>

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

      <ListRow
        contents={
          <ListRow.Texts
            type="3RowTypeA"
            top={'기본 정기적금'}
            topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
            middle={'연 이자율: 3.2%'}
            middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
            bottom={'100,000원 ~ 500,000원 | 12개월'}
            bottomProps={{ fontSize: 13, color: colors.grey600 }}
          />
        }
        right={<Assets.Icon name="icon-check-circle-green" />}
        onClick={() => {}}
      />
      <ListRow
        contents={
          <ListRow.Texts
            type="3RowTypeA"
            top={'고급 정기적금'}
            topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
            middle={'연 이자율: 2.8%'}
            middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
            bottom={'50,000원 ~ 1,000,000원 | 24개월'}
            bottomProps={{ fontSize: 13, color: colors.grey600 }}
          />
        }
        onClick={() => {}}
      />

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
