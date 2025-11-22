import { useEffect, useMemo, useState } from 'react';
import { http, isHttpError } from 'tosslib';

import {
  Assets,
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

interface SavingsProduct {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

export function SavingsCalculatorPage() {
  const [selectedTab, setSelectedTab] = useState<'products' | 'results'>('products');
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [error, setError] = useState<string | null>(null);

  // statesfor filter
  const [goalAmount, setGoalAmount] = useState<number>(0);
  const [monthlyAmount, setMonthlyAmount] = useState<number>(0);
  const [term, setTerm] = useState<number>(0);

  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await http.get<SavingsProduct[]>('/api/savings-products');
        setProducts(response);
      } catch (e) {
        if (isHttpError(e)) {
          setError(e.message);
        } else {
          setError('알 수 없는 오류가 발생했습니다.');
        }
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    if (!monthlyAmount && !term) return products;

    return products.filter(product => {
      if (term && product.availableTerms !== term) return false;
      if (monthlyAmount && (monthlyAmount < product.minMonthlyAmount || monthlyAmount > product.maxMonthlyAmount))
        return false;
      return true;
    });
  }, [products, term, monthlyAmount]);

  const calculationResults = useMemo(() => {
    if (!selectedProduct) return null;

    const annualRate = selectedProduct.annualRate / 100;

    // 예상 수익 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
    const expectedAmount = monthlyAmount * term * (1 + annualRate * 0.5);

    // 목표 금액과의 차이 = 예상 수익 금액 - 목표 금액
    const difference = expectedAmount - goalAmount;

    // 추천 월 납입 금액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))
    const recommendedMonthlyAmount = goalAmount / (term * (1 + annualRate * 0.5));
    const roundedRecommendedAmount = Math.round(recommendedMonthlyAmount / 1000) * 1000;

    return {
      expectedAmount: Math.floor(expectedAmount).toLocaleString('ko-KR'),
      difference,
      differenceAmount: Math.floor(difference).toLocaleString('ko-KR'),
      recommendedMonthlyAmount: roundedRecommendedAmount.toLocaleString('ko-KR'),
    };
  }, [selectedProduct, monthlyAmount, goalAmount, term]);

  const recommendedProducts = useMemo(() => {
    const filteredList = [...filteredProducts];
    return filteredList.sort((a, b) => b.annualRate - a.annualRate).slice(0, 2);
  }, [filteredProducts]);

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={goalAmount.toLocaleString('ko-KR')}
        onChange={e => setGoalAmount(Number(e.target.value.replace(/[^0-9]/g, '')))}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount.toLocaleString('ko-KR')}
        onChange={e => setMonthlyAmount(Number(e.target.value.replace(/[^0-9]/g, '')))}
      />
      <Spacing size={16} />
      <SelectBottomSheet label="저축 기간" title="저축 기간을 선택해주세요" value={term} onChange={setTerm}>
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={18}>18개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => setSelectedTab(value as 'products' | 'results')}>
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {selectedTab === 'products' &&
        filteredProducts.map(product => (
          <ListRow
            key={product.id}
            contents={
              <ListRow.Texts
                type="3RowTypeA"
                top={product.name}
                topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                middle={`연 이자율: ${product.annualRate}%`}
                middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                bottom={`${product.minMonthlyAmount.toLocaleString('ko-KR')}원 ~ ${product.maxMonthlyAmount.toLocaleString('ko-KR')}원 | ${product.availableTerms}개월`}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
            }
            right={
              <Assets.Icon
                name={selectedProduct?.id === product.id ? 'icon-check-circle-green' : 'icon-check-circle'}
              />
            }
            onClick={() => setSelectedProduct(product)}
          />
        ))}

      {selectedTab === 'results' && (
        <>
          {selectedProduct ? (
            <>
              <Spacing size={8} />

              <ListRow
                contents={
                  <ListRow.Texts
                    type="2RowTypeA"
                    top="예상 수익 금액"
                    topProps={{ color: colors.grey600 }}
                    bottom={`${calculationResults!.expectedAmount}원`}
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
                    bottom={`${calculationResults!.difference >= 0 ? '+' : ''}${calculationResults!.differenceAmount}원`}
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
                    bottom={`${calculationResults!.recommendedMonthlyAmount}원`}
                    bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
                  />
                }
              />

              <Spacing size={8} />
              <Border height={16} />
              <Spacing size={8} />

              <ListHeader
                title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>}
              />
              <Spacing size={12} />

              {recommendedProducts.map(product => (
                <ListRow
                  key={product.id}
                  contents={
                    <ListRow.Texts
                      type="3RowTypeA"
                      top={product.name}
                      topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                      middle={`연 이자율: ${product.annualRate}%`}
                      middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                      bottom={`${product.minMonthlyAmount.toLocaleString('ko-KR')}원 ~ ${product.maxMonthlyAmount.toLocaleString('ko-KR')}원 | ${product.availableTerms}개월`}
                      bottomProps={{ fontSize: 13, color: colors.grey600 }}
                    />
                  }
                  right={
                    selectedProduct?.id === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined
                  }
                />
              ))}

              <Spacing size={40} />
            </>
          ) : (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
          )}
        </>
      )}
    </>
  );
}
