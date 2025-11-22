import {
  Assets,
  Border,
  Button,
  colors,
  Flex,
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
import { useCallback, useEffect, useMemo, useState } from 'react';

interface SavingsProduct {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

const SAVING_PERIOD_OPTIONS = [
  { value: 6, label: '6개월' },
  { value: 12, label: '12개월' },
  { value: 24, label: '24개월' },
] as const;

type SavingPeriod = (typeof SAVING_PERIOD_OPTIONS)[number]['value'];

const parseNumberFromString = (value: string): number => {
  const numericValue = value.replace(/[^0-9]/g, '');
  return numericValue ? parseInt(numericValue, 10) : 0;
};

const isSavingPeriod = (value: unknown): value is SavingPeriod => {
  return SAVING_PERIOD_OPTIONS.some(option => option.value === value);
};

const fadeInUpStyle = (delay: number) => ({
  opacity: 0,
  animation: 'fadeInUp 0.5s ease-out forwards',
  animationDelay: `${delay}s`,
  '@keyframes fadeInUp': {
    '0%': {
      opacity: 0,
      transform: 'translateY(20px)',
    },
    '100%': {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
});

const LoadingSpinner = () => (
  <Flex alignItems="center" justifyContent="center" css={{ padding: '40px 0' }}>
    <div
      css={{
        width: '40px',
        height: '40px',
        border: `3px solid ${colors.grey200}`,
        borderTop: `3px solid ${colors.blue600}`,
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
        '@keyframes spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      }}
    />
  </Flex>
);

const FadeInItem = ({ children, index }: { children: React.ReactNode; index: number }) => (
  <div css={fadeInUpStyle(index * 0.1)}>{children}</div>
);

const calculateSavingsResults = (
  monthlyPayment: number,
  savingPeriod: number,
  targetAmount: number,
  annualRate: number
) => {
  const expectedAmount = Math.round(monthlyPayment * savingPeriod * (1 + (annualRate / 100) * 0.5));

  const difference = Math.round(targetAmount - expectedAmount);

  const recommendedMonthlyPayment =
    targetAmount > 0 ? Math.round(targetAmount / (savingPeriod * (1 + (annualRate / 100) * 0.5)) / 1000) * 1000 : 0;

  return { expectedAmount, difference, recommendedMonthlyPayment };
};

type TabValue = 'products' | 'results';

export function SavingsCalculatorPage() {
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [targetAmount, setTargetAmount] = useState<number>(0);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);
  const [savingPeriod, setSavingPeriod] = useState<SavingPeriod>(SAVING_PERIOD_OPTIONS[1].value); // 12개월
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<TabValue>('products');

  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await http.get<SavingsProduct[]>('/api/savings-products');
      setProducts(response);
    } catch (e) {
      if (isHttpError(e)) {
        setError('적금 상품을 불러오는데 실패했습니다.');
        console.error('적금 상품을 불러오는데 실패했습니다:', e.message);
      } else {
        setError('알 수 없는 오류가 발생했습니다.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const isMonthlyPaymentValid =
        monthlyPayment === 0 ||
        (monthlyPayment >= product.minMonthlyAmount && monthlyPayment <= product.maxMonthlyAmount);

      const isSavingPeriodValid = product.availableTerms === savingPeriod;

      return isMonthlyPaymentValid && isSavingPeriodValid;
    });
  }, [products, monthlyPayment, savingPeriod]);

  const selectedProduct = useMemo(() => {
    return products.find(product => product.id === selectedProductId);
  }, [products, selectedProductId]);

  const recommendedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => b.annualRate - a.annualRate).slice(0, 2);
  }, [filteredProducts]);

  const calculationResults = useMemo(() => {
    if (!selectedProduct) {
      return null;
    }
    return calculateSavingsResults(monthlyPayment, savingPeriod, targetAmount, selectedProduct.annualRate);
  }, [selectedProduct, monthlyPayment, savingPeriod, targetAmount]);

  const handleTargetAmountChange = useCallback((value: string | React.ChangeEvent<HTMLInputElement>) => {
    const stringValue = typeof value === 'string' ? value : value.target.value;
    setTargetAmount(parseNumberFromString(stringValue));
  }, []);

  const handleMonthlyPaymentChange = useCallback((value: string | React.ChangeEvent<HTMLInputElement>) => {
    const stringValue = typeof value === 'string' ? value : value.target.value;
    setMonthlyPayment(parseNumberFromString(stringValue));
  }, []);

  const handleSavingPeriodChange = useCallback((value: unknown) => {
    if (isSavingPeriod(value)) {
      setSavingPeriod(value);
    }
  }, []);

  const handleProductSelect = useCallback((productId: string) => {
    setSelectedProductId(prev => (prev === productId ? null : productId));
  }, []);

  const handleTabChange = useCallback((value: unknown) => {
    if (value === 'products' || value === 'results') {
      setCurrentTab(value);
    }
  }, []);

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount > 0 ? targetAmount.toLocaleString() : ''}
        onChange={handleTargetAmountChange}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyPayment > 0 ? monthlyPayment.toLocaleString() : ''}
        onChange={handleMonthlyPaymentChange}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={savingPeriod}
        onChange={handleSavingPeriodChange}
      >
        {SAVING_PERIOD_OPTIONS.map(option => (
          <SelectBottomSheet.Option key={option.value} value={option.value}>
            {option.label}
          </SelectBottomSheet.Option>
        ))}
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={handleTabChange}>
        <Tab.Item value="products" selected={currentTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={currentTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {currentTab === 'products' && (
        <>
          <Spacing size={8} />
          {isLoading ? (
            <LoadingSpinner />
          ) : error ? (
            <>
              <ListRow contents={<ListRow.Texts type="1RowTypeA" top={error} topProps={{ color: colors.red600 }} />} />
              <Spacing size={16} />
              <Button onClick={fetchProducts}>다시 시도</Button>
              <Spacing size={16} />
            </>
          ) : filteredProducts.length === 0 ? (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="조건에 맞는 상품이 없습니다." />} />
          ) : (
            filteredProducts.map((product, index) => (
              <FadeInItem key={product.id} index={index}>
                <ListRow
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
                  right={selectedProductId === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
                  onClick={() => handleProductSelect(product.id)}
                />
              </FadeInItem>
            ))
          )}
        </>
      )}

      {currentTab === 'results' && (
        <>
          <Spacing size={8} />

          {selectedProduct ? (
            <>
              {[
                { top: '예상 수익 금액', bottom: calculationResults?.expectedAmount },
                { top: '목표 금액과의 차이', bottom: calculationResults?.difference },
                { top: '추천 월 납입 금액', bottom: calculationResults?.recommendedMonthlyPayment },
              ].map((item, index) => (
                <FadeInItem key={item.top} index={index}>
                  <ListRow
                    contents={
                      <ListRow.Texts
                        type="2RowTypeA"
                        top={item.top}
                        topProps={{ color: colors.grey600 }}
                        bottom={`${item.bottom?.toLocaleString()}원`}
                        bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
                      />
                    }
                  />
                </FadeInItem>
              ))}
            </>
          ) : (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
          )}

          <Spacing size={8} />
          <Border height={16} />
          <Spacing size={8} />

          <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
          <Spacing size={12} />

          {isLoading ? (
            <LoadingSpinner />
          ) : error ? (
            <>
              <ListRow contents={<ListRow.Texts type="1RowTypeA" top={error} topProps={{ color: colors.red600 }} />} />
              <Spacing size={16} />
              <Button onClick={fetchProducts}>다시 시도</Button>
              <Spacing size={16} />
            </>
          ) : recommendedProducts.length === 0 ? (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="조건에 맞는 추천 상품이 없습니다." />} />
          ) : (
            recommendedProducts.map((product, index) => (
              <FadeInItem key={product.id} index={index}>
                <ListRow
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
                  right={selectedProductId === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
                />
              </FadeInItem>
            ))
          )}

          <Spacing size={40} />
        </>
      )}
    </>
  );
}
