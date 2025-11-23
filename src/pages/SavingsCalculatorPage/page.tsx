import { useState, useEffect, useMemo } from 'react';
import {
  Border,
  colors,
  ListHeader,
  ListRow,
  NavigationBar,
  SelectBottomSheet,
  Spacing,
  Tab,
  TextField,
} from 'tosslib';

import { fetchSavingsProducts } from './api/savingsProducts';
import { SavingsProductRow } from './components/SavingsProductRow';
import { RECOMMENDED_PRODUCT_COUNT } from './constants/savings';
import type { SavingsProduct } from './types/savings';
import {
  calculateDiffFromGoal,
  calculateExpectedEarning,
  calculateRecommendedMonthlyAmount,
  canCalculateDiff,
  canCalculateExpectedEarning,
  canCalculateRecommendedAmount,
  isProductMatchingFilter,
} from './utils/savingsCalculator';

export function SavingsCalculatorPage() {
  const [selectedTab, setSelectedTab] = useState<'products' | 'results'>('products');

  const [allProducts, setAllProducts] = useState<SavingsProduct[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);

  const [goalAmount, setGoalAmount] = useState<number | null>(null);
  const [monthlyAmount, setMonthlyAmount] = useState<number | null>(null);
  const [term, setTerm] = useState(12);

  useEffect(() => {
    const loadProducts = async () => {
      const products = await fetchSavingsProducts();
      setAllProducts(products);
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => isProductMatchingFilter(product, term, monthlyAmount));
  }, [allProducts, term, monthlyAmount]);

  const recommendedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => b.annualRate - a.annualRate).slice(0, RECOMMENDED_PRODUCT_COUNT);
  }, [filteredProducts]);

  const expectedEarningAmount = useMemo(() => {
    if (!canCalculateExpectedEarning(selectedProduct, monthlyAmount)) {
      return null;
    }
    return calculateExpectedEarning(monthlyAmount!, term, selectedProduct!.annualRate);
  }, [selectedProduct, monthlyAmount, term]);

  const diffBetweenGoalAndExpected = useMemo(() => {
    if (!canCalculateDiff(selectedProduct, goalAmount, expectedEarningAmount)) {
      return null;
    }
    return calculateDiffFromGoal(goalAmount!, expectedEarningAmount!);
  }, [selectedProduct, goalAmount, expectedEarningAmount]);

  const recommendedMonthlyAmount = useMemo(() => {
    if (!canCalculateRecommendedAmount(selectedProduct, goalAmount)) {
      return null;
    }
    return calculateRecommendedMonthlyAmount(goalAmount!, term, selectedProduct!.annualRate);
  }, [selectedProduct, goalAmount, term]);

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        onChange={e => setGoalAmount(Number(e.target.value))}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        onChange={e => setMonthlyAmount(Number(e.target.value))}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={term}
        onChange={term => setTerm(term)}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab
        onChange={tab => {
          console.log(tab);
          setSelectedTab(tab as 'products' | 'results');
        }}
      >
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {selectedTab === 'products' &&
        filteredProducts.map(product => (
          <SavingsProductRow
            key={product.id}
            product={product}
            isSelected={selectedProduct?.id === product.id}
            onSelect={setSelectedProduct}
          />
        ))}

      {selectedTab === 'results' && (
        <>
          <Spacing size={8} />

          {!selectedProduct && <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />}
          {selectedProduct && (
            <>
              <ListRow
                contents={
                  <ListRow.Texts
                    type="2RowTypeA"
                    top="예상 수익 금액"
                    topProps={{ color: colors.grey600 }}
                    bottom={
                      expectedEarningAmount != null
                        ? `${expectedEarningAmount.toLocaleString()}원`
                        : '월 납입액을 입력해주세요'
                    }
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
                    bottom={
                      diffBetweenGoalAndExpected != null
                        ? `${diffBetweenGoalAndExpected.toLocaleString()}원`
                        : '목표 금액을 입력해주세요'
                    }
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
                    bottom={
                      recommendedMonthlyAmount != null
                        ? `${recommendedMonthlyAmount.toLocaleString()}원`
                        : '목표 금액을 입력해주세요'
                    }
                    bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
                  />
                }
              />
            </>
          )}

          <Spacing size={8} />
          <Border height={16} />
          <Spacing size={8} />

          <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
          <Spacing size={12} />

          {recommendedProducts.map(product => (
            <SavingsProductRow
              key={product.id}
              product={product}
              isSelected={selectedProduct?.id === product.id}
              onSelect={setSelectedProduct}
            />
          ))}

          <Spacing size={40} />
        </>
      )}
    </>
  );
}
