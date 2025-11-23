import { Filter, SavingsProduct } from 'pages/types';
import {
  calculateDifference,
  calculateExpectedProfit,
  calculateRecommendedMonthlyPayment,
} from 'pages/utils/calculateFunc';
import formatPrice from 'pages/utils/formatPrice';
import { colors, ListRow } from 'tosslib';

type CalculateResultProps = {
  filter: Filter;
  selectedProduct?: SavingsProduct;
};

const CalculateResult = ({ filter, selectedProduct }: CalculateResultProps) => {
  if (!selectedProduct) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  const expectedProfit = calculateExpectedProfit({
    monthlyPayment: selectedProduct.minMonthlyAmount,
    term: selectedProduct.availableTerms,
    interestRate: selectedProduct.annualRate,
  });

  const difference = calculateDifference({
    targetAmount: filter.targetAmount,
    expectedProfit,
  });

  const recommendedMonthlyPayment = calculateRecommendedMonthlyPayment({
    targetAmount: filter.targetAmount,
    term: selectedProduct.availableTerms,
    interestRate: selectedProduct.annualRate,
  });

  return (
    <>
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`${formatPrice(expectedProfit)}원`}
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
            bottom={`${formatPrice(difference)}원`}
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
            bottom={`${formatPrice(recommendedMonthlyPayment)}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />
    </>
  );
};

export default CalculateResult;
