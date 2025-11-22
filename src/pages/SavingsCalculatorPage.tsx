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
import useSavingProducts from 'features/saving-calculator/hooks/useSavingProducts';
import { formatCurrency } from 'shared/utils/format';
import useFilteredSavingProducts from 'features/saving-calculator/hooks/useFilteredSavingProducts';
import { useState } from 'react';
import useProductSelection from 'features/saving-calculator/hooks/useProductSelection';
import useSavingsCalculator from 'features/saving-calculator/hooks/useSavingsCalculator';

export function SavingsCalculatorPage() {
  const [targetAmount, setTargetAmount] = useState<number>(0);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);
  const [term, setTerm] = useState<number>(12);
  const [tabValue, setTabValue] = useState<'products' | 'results'>('products');

  const { savingProducts, isLoading, error } = useSavingProducts();
  const { filteredProducts, recommendedProducts } = useFilteredSavingProducts(savingProducts, monthlyPayment, term);
  const { selectedProduct, setSelectedProduct } = useProductSelection();
  const { expectedAmount, difference, recommendedMonthlyPayment } = useSavingsCalculator({
    targetAmount,
    monthlyPayment,
    term,
    selectedProduct,
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  const handleMonthlyPaymentChange = (value: string) => {
    const numericValue = Number(value);
    if (!isNaN(numericValue)) {
      setMonthlyPayment(numericValue);
    }
  };

  const handleTargetAmountChange = (value: string) => {
    const numericValue = Number(value);
    if (!isNaN(numericValue)) {
      setTargetAmount(numericValue);
    }
  };

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount.toString()}
        onChange={e => handleTargetAmountChange(e.target.value)}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyPayment.toString()}
        onChange={e => handleMonthlyPaymentChange(e.target.value)}
      />
      <Spacing size={16} />
      <SelectBottomSheet label="저축 기간" title="저축 기간을 선택해주세요" value={term} onChange={setTerm}>
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => setTabValue(value as 'products' | 'results')}>
        <Tab.Item value="products" selected={tabValue === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={tabValue === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {tabValue === 'products' &&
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
                bottom={`${formatCurrency(product.minMonthlyAmount)}원 ~ ${formatCurrency(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
            }
            right={selectedProduct?.id === product.id && <Assets.Icon name="icon-check-circle-green" />}
            onClick={() => {
              setSelectedProduct(product);
            }}
          />
        ))}

      {tabValue === 'results' && !selectedProduct && (
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
      )}

      {tabValue === 'results' && selectedProduct && (
        <>
          <Spacing size={8} />

          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top="예상 수익 금액"
                topProps={{ color: colors.grey600 }}
                bottom={`${formatCurrency(expectedAmount)}원`}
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
                bottom={`${difference >= 0 ? '' : '-'}${formatCurrency(Math.abs(difference))}원`}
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
                bottom={`${formatCurrency(recommendedMonthlyPayment)}원`}
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />

          <Spacing size={8} />
          <Border height={16} />
          <Spacing size={8} />

          <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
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
                  bottom={`${formatCurrency(product.minMonthlyAmount)}원 ~ ${formatCurrency(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`}
                  bottomProps={{ fontSize: 13, color: colors.grey600 }}
                />
              }
              right={selectedProduct?.id === product.id && <Assets.Icon name="icon-check-circle-green" />}
            />
          ))}

          <Spacing size={40} />
        </>
      )}
    </>
  );
}
