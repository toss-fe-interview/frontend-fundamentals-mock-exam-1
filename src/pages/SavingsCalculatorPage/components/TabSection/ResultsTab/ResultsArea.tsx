import { colors, ListRow, Spacing } from 'tosslib';
import { useFormContext } from 'react-hook-form';
import { useGetSavingsProducts } from 'pages/SavingsCalculatorPage/apis/useGetSavingsProducts';

import { calcExpectedProfit } from 'pages/SavingsCalculatorPage/models/calcExpectedProfit';
import { calcDiffFromTarget } from 'pages/SavingsCalculatorPage/models/calcDiffFromTarget';
import { calcRecommendedMonthlyAmount } from 'pages/SavingsCalculatorPage/models/calcRecommendedMonthlyAmount';
import { getExpectedProfitText } from 'pages/SavingsCalculatorPage/models/getExpectedProfitText';
import { getDiffFromTargetText } from 'pages/SavingsCalculatorPage/models/getDiffFromTargetText';
import { getRecommendedMonthlyAmountText } from 'pages/SavingsCalculatorPage/models/getRecommendedMonthlyAmountText';

import { FormValues } from 'pages/SavingsCalculatorPage/types/Form';

export function ResultsArea(props: { selectedProductId: string | null }) {
  const { watch } = useFormContext<FormValues>();
  const targetAmount = watch('targetAmount');
  const monthlyAmount = watch('monthlyAmount');
  const savingTerms = watch('savingTerms');

  const { data } = useGetSavingsProducts();

  const selectedProduct = data?.find(product => product.id === props.selectedProductId);

  if (!props.selectedProductId || !selectedProduct) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  const expectedProfit = calcExpectedProfit({
    monthlyAmount,
    savingTerms,
    annualRate: selectedProduct.annualRate,
  });

  const diffFromTarget = calcDiffFromTarget({ targetAmount, expectedProfit });

  const recommendedMonthlyAmount = calcRecommendedMonthlyAmount({
    targetAmount,
    savingTerms,
    annualRate: selectedProduct.annualRate,
  });

  return (
    <>
      <Spacing size={8} />
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={getExpectedProfitText({ expectedProfit, monthlyAmount })}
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
            bottom={getDiffFromTargetText({ diffFromTarget, targetAmount, monthlyAmount })}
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
            bottom={getRecommendedMonthlyAmountText({ recommendedMonthlyAmount, targetAmount })}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />
      <Spacing size={8} />
    </>
  );
}
