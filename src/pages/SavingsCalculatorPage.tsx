import { useState, useEffect } from 'react';
import {
  Assets,
  Border,
  colors,
  http,
  isHttpError,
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
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 아래 3개 값은 서로 연관성이 높으므로, 별도 state가 아닌 단일 객체 state로 관리할지 생각해보기
  const [goalAmount, setGoalAmount] = useState<number | null>(null);
  const [monthlyAmount, setMonthlyAmount] = useState<number | null>(null);
  const [term, setTerm] = useState(12);

  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);

  const [expectedEarningAmount, setExpectedEarningAmount] = useState<number | null>(null);
  const [diffBetweenGoalAndExpected, setDiffBetweenGoalAndExpected] = useState<number | null>(null);
  const [recommendedMonthlyAmount, setRecommendedMonthlyAmount] = useState<number | null>(null);

  const [tab, setTab] = useState<'products' | 'results'>('products');

  const getProducts = async () => {
    let products: SavingsProduct[] = [];
    let isLoading = true;

    try {
      const response = await http.get<SavingsProduct[]>('/api/savings-products');
      products = response;
    } catch (e) {
      if (isHttpError(e)) {
        console.error(e.message);
      }
    } finally {
      isLoading = false;
    }

    return { products, isLoading };
  };

  useEffect(() => {
    const getFilteredProducts = (products: SavingsProduct[]) => {
      return products.filter(product => {
        return (
          product.availableTerms === term &&
          (monthlyAmount === null
            ? true
            : monthlyAmount >= product.minMonthlyAmount && monthlyAmount <= product.maxMonthlyAmount)
        );
      });
    };

    const syncProducts = async () => {
      const { products, isLoading } = await getProducts();
      setProducts(getFilteredProducts(products));
      setIsLoading(isLoading);
    };

    // 데이터를 가져오는 로직과 필터링하는 로직은 effect를 분리해야 할듯
    syncProducts();
  }, [monthlyAmount, term]);

  /* TODO: `예상 수익 금액`, `목표 금액과의 차이`, `추천 월 납입 금액` 계산 로직 구현
  - 예상 수익 금액(expectedEarningAmount) 
    - 공식: `예상 수익 금액 = 월 납입액(monthlyAmount) * 저축 기간(term) * (1 + 연이자율(selectedProduct.annualRate) * 0.5)`
  - 목표 금액과의 차이(diffBetweenGoalAndExpected)
    - 공식: `목표 금액과의 차이 = 목표 금액(goalAmount) - 예상 수익 금액`
  - 추천 월 납입 금액(recommendedMonthlyAmount)
    - 공식: `추천 월 납입액 = 목표 금액(goalAmount) ÷ (저축 기간(term) * (1 + 연이자율(selectedProduct.annualRate) * 0.5))`
    - 1,000원 단위로 반올림
 
  만약 사용자가 적금 상품을 선택하지 않았다면 “상품을 선택해주세요”를 출력해주세요. 
  */
  useEffect(() => {
    // 1. expectedEarningAmount 계산
    // @TODO: null이 아니라 0인 경우 체크
    if (!selectedProduct || !monthlyAmount) {
      return;
    }

    const calculateExpectedEarningAmount = () => {
      return monthlyAmount * term * (1 + selectedProduct.annualRate * 0.5);
    };

    setExpectedEarningAmount(calculateExpectedEarningAmount());
  }, [monthlyAmount, selectedProduct, term]);

  useEffect(() => {
    // 2. diffBetweenGoalAndExpected 계산
    // @TODO: null이 아니라 0인 경우 체크
    if (!selectedProduct || !goalAmount || !expectedEarningAmount) {
      return;
    }

    const calculateDiffBetweenGoalAndExpected = () => {
      return goalAmount - expectedEarningAmount;
    };

    setDiffBetweenGoalAndExpected(calculateDiffBetweenGoalAndExpected());
  }, [goalAmount, expectedEarningAmount, selectedProduct]);

  useEffect(() => {
    // 3. recommendedMonthlyAmount 계산
    // @TODO: null이 아니라 0인 경우 체크
    if (!selectedProduct || !goalAmount || !monthlyAmount) {
      return;
    }

    const calculateRecommendedMonthlyAmount = () => {
      // @TODO: 천원 단위로 반올림하는 로직이 출제의도와 맞게 구현되었는지 체크
      return Math.round(goalAmount / (term * (1 + selectedProduct.annualRate * 0.5)) / 1000) * 1000;
    };

    setRecommendedMonthlyAmount(calculateRecommendedMonthlyAmount());
  }, [goalAmount, monthlyAmount, selectedProduct, term]);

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
          setTab(tab as 'products' | 'results');
        }}
      >
        <Tab.Item value="products" selected={tab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={tab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {tab === 'products' &&
        products.map(product => (
          <ListRow
            key={product.id}
            contents={
              <ListRow.Texts
                type="3RowTypeA"
                top={product.name}
                topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                middle={`연 이자율: ${product.annualRate}%`}
                middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                bottom={`${product.minMonthlyAmount.toLocaleString()}원 ~ ${product.maxMonthlyAmount.toLocaleString()}원 | ${product.availableTerms}개월`}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
            }
            right={selectedProduct?.id === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
            // TODO: 외부 함수로 분리할지 고민
            onClick={() => setSelectedProduct(product)}
          />
        ))}

      {tab === 'results' && (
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
                    bottom={`${expectedEarningAmount?.toLocaleString()}원`}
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
                    bottom={`${diffBetweenGoalAndExpected?.toLocaleString()}원`}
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
                    bottom={`${recommendedMonthlyAmount?.toLocaleString()}원`}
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

          {products
            .sort((a, b) => b.annualRate - a.annualRate)
            .slice(0, 2)
            .map(product => (
              <ListRow
                key={product.id}
                contents={
                  <ListRow.Texts
                    type="3RowTypeA"
                    top={product.name}
                    topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                    middle={`연 이자율: ${product.annualRate}%`}
                    middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                    bottom={`${product.minMonthlyAmount.toLocaleString()}원 ~ ${product.maxMonthlyAmount.toLocaleString()}원 | ${product.availableTerms}개월`}
                    bottomProps={{ fontSize: 13, color: colors.grey600 }}
                  />
                }
                right={selectedProduct?.id === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
                // TODO: 외부 함수로 분리할지 고민
                onClick={() => setSelectedProduct(product)}
              />
            ))}

          <Spacing size={40} />
        </>
      )}
    </>
  );
}
