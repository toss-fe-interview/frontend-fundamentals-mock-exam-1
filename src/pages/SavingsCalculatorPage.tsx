import { useSuspenseQuery } from '@tanstack/react-query';
import { SavingsCalculator, SavingsProductItem } from 'components';
import { SavingsProduct } from 'models';
import { getSavingsProductsQueryOptions } from 'queries';
import { useState } from 'react';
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

const filterProducts = (data: SavingsProduct[], monthlyPayment: number, term: number) =>
  data.filter(({ minMonthlyAmount, maxMonthlyAmount, availableTerms }) => {
    const isTargetAmountValid = monthlyPayment >= minMonthlyAmount && monthlyPayment <= maxMonthlyAmount;
    const isTermValid = term === availableTerms;

    return isTargetAmountValid && isTermValid;
  });

export function SavingsCalculatorPage() {
  const { data } = useSuspenseQuery(getSavingsProductsQueryOptions());

  const [targetAmount, setTargetAmount] = useState(0);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [term, setTerm] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);

  const handleTargetAmount = (value: string) => {
    const number = Number(value.replace(/,/g, ''));
    if (isNaN(number)) {
      return;
    }
    setTargetAmount(number);
  };

  const handleMonthlyPayment = (value: string) => {
    const number = Number(value.replace(/,/g, ''));
    if (isNaN(number)) {
      return;
    }
    setMonthlyPayment(number);
  };

  const handleTerm = (value: number) => {
    setTerm(value);
  };

  const filteredProducts = filterProducts(data, monthlyPayment, term);

  const selectProduct = (id: string) => {
    setSelectedProduct(filteredProducts.find(product => product.id === id) ?? null);
  };

  return (
    <>
      <SavingsCalculator
        targetAmount={targetAmount}
        monthlyPayment={monthlyPayment}
        term={term}
        onTargetAmount={handleTargetAmount}
        onMonthlyPayment={handleMonthlyPayment}
        onTerm={handleTerm}
      />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={() => {}}>
        <Tab.Item value="products" selected={true}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={false}>
          계산 결과
        </Tab.Item>
      </Tab>

      {filteredProducts.map(({ id, name, annualRate, minMonthlyAmount, maxMonthlyAmount, availableTerms }) => (
        <SavingsProductItem
          key={id}
          id={id}
          name={name}
          annualRate={annualRate}
          minMonthlyAmount={minMonthlyAmount}
          maxMonthlyAmount={maxMonthlyAmount}
          availableTerms={availableTerms}
          isSelected={selectedProduct?.id === id}
          onClick={() => selectProduct(id)}
        />
      ))}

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
