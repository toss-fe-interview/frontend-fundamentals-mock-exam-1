import { useEffect, useState } from 'react';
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
  http,
} from 'tosslib';

interface SavingsProduct {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

type TabType = 'products' | 'results';

const AVAILABLE_TERMS = [6, 12, 24] as const;
const DEFAULT_TERM = 12;
const ROUNDING_UNIT = 1000;

function useSavingsProducts() {
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const data = await http.get<SavingsProduct[]>('/api/savings-products');
        setProducts(data);
        setError(null);
      } catch (e) {
        setError('상품 목록을 불러오는데 실패했습니다.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, isLoading, error };
}

function formatCurrency(value: number): string {
  return value.toLocaleString('ko-KR');
}

function calculateExpectedAmount(monthlyAmount: number, termInMonths: number, annualRate: number): number {
  return Math.floor(monthlyAmount * termInMonths * (1 + (annualRate / 100) * 0.5));
}

function calculateDifference(targetAmount: number, expectedAmount: number): number {
  return expectedAmount - targetAmount;
}

function calculateRecommendedMonthly(targetAmount: number, termInMonths: number, annualRate: number): number {
  const amount = targetAmount / (termInMonths * (1 + (annualRate / 100) * 0.5));
  return Math.round(amount / ROUNDING_UNIT) * ROUNDING_UNIT;
}

function getTopRecommendations(products: SavingsProduct[], count: number): SavingsProduct[] {
  return [...products].sort((a, b) => b.annualRate - a.annualRate).slice(0, count);
}

function filterProducts(products: SavingsProduct[], monthlyAmount: string, savingsPeriod: number): SavingsProduct[] {
  return products.filter(product => {
    const amount = Number(monthlyAmount);

    // 월 납입액이 입력되지 않았으면 기간만 체크
    if (!monthlyAmount || amount === 0) {
      return product.availableTerms === savingsPeriod;
    }

    // 월 납입액이 상품의 범위 내에 있고, 기간이 일치하는지 체크
    const isAmountInRange = amount >= product.minMonthlyAmount && amount <= product.maxMonthlyAmount;
    const isTermMatch = product.availableTerms === savingsPeriod;

    return isAmountInRange && isTermMatch;
  });
}

export function SavingsCalculatorPage() {
  const { products, isLoading, error } = useSavingsProducts();

  // 입력 상태 관리
  const [targetAmount, setTargetAmount] = useState('');
  const [monthlyAmount, setMonthlyAmount] = useState('');
  const [savingsPeriod, setSavingsPeriod] = useState(DEFAULT_TERM);

  // 선택된 상품 관리
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // 탭 상태 관리
  const [activeTab, setActiveTab] = useState<TabType>('products');

  // 필터링된 상품 목록
  const filteredProducts = filterProducts(products, monthlyAmount, savingsPeriod);

  // 선택된 상품 정보
  const selectedProduct = products.find(p => p.id === selectedProductId);

  // 추천 상품 (연 이자율 높은 상위 2개)
  const topRecommendations = getTopRecommendations(filteredProducts, 2);

  if (isLoading) {
    return (
      <>
        <NavigationBar title="적금 계산기" />
        <Spacing size={16} />
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="로딩 중..." />} />
      </>
    );
  }

  if (error) {
    return (
      <>
        <NavigationBar title="적금 계산기" />
        <Spacing size={16} />
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top={error} />} />
      </>
    );
  }

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount}
        onChange={e => setTargetAmount(e.target.value)}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount}
        onChange={e => setMonthlyAmount(e.target.value)}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={savingsPeriod}
        onChange={value => setSavingsPeriod(value as number)}
      >
        {AVAILABLE_TERMS.map(term => (
          <SelectBottomSheet.Option key={term} value={term}>
            {term}개월
          </SelectBottomSheet.Option>
        ))}
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => setActiveTab(value as TabType)}>
        <Tab.Item value="products" selected={activeTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={activeTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {activeTab === 'products' ? (
        <>
          {filteredProducts.length === 0 ? (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="조건에 맞는 상품이 없습니다." />} />
          ) : (
            filteredProducts.map(product => {
              const isSelected = selectedProductId === product.id;
              return (
                <ListRow
                  key={product.id}
                  contents={
                    <ListRow.Texts
                      type="3RowTypeA"
                      top={product.name}
                      topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                      middle={`연 이자율: ${product.annualRate}%`}
                      middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                      bottom={`${formatCurrency(product.minMonthlyAmount)}원 ~ ${formatCurrency(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`}
                      bottomProps={{ fontSize: 13, color: colors.grey600 }}
                    />
                  }
                  right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
                  onClick={() => setSelectedProductId(product.id)}
                />
              );
            })
          )}
        </>
      ) : (
        <>
          {!selectedProduct ? (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
          ) : (
            <>
              <Spacing size={8} />
              <ListRow
                contents={
                  <ListRow.Texts
                    type="2RowTypeA"
                    top="예상 수익 금액"
                    topProps={{ color: colors.grey600 }}
                    bottom={`${formatCurrency(
                      calculateExpectedAmount(Number(monthlyAmount), savingsPeriod, selectedProduct.annualRate)
                    )}원`}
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
                    bottom={`${formatCurrency(
                      calculateDifference(
                        Number(targetAmount),
                        calculateExpectedAmount(Number(monthlyAmount), savingsPeriod, selectedProduct.annualRate)
                      )
                    )}원`}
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
                    bottom={`${formatCurrency(
                      calculateRecommendedMonthly(Number(targetAmount), savingsPeriod, selectedProduct.annualRate)
                    )}원`}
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

              {topRecommendations.map(product => {
                const isSelected = selectedProductId === product.id;
                return (
                  <ListRow
                    key={product.id}
                    contents={
                      <ListRow.Texts
                        type="3RowTypeA"
                        top={product.name}
                        topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                        middle={`연 이자율: ${product.annualRate}%`}
                        middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                        bottom={`${formatCurrency(product.minMonthlyAmount)}원 ~ ${formatCurrency(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`}
                        bottomProps={{ fontSize: 13, color: colors.grey600 }}
                      />
                    }
                    right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
                    onClick={() => setSelectedProductId(product.id)}
                  />
                );
              })}

              <Spacing size={40} />
            </>
          )}
        </>
      )}
    </>
  );
}
