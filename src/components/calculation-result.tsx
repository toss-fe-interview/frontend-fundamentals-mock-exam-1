import { useSavingsProducts } from 'services';
import { colors, ListRow } from 'tosslib';

interface Props {
  annualRate: number;
  monthlyPayment: number;
  term: number;
  targetAmount: number;
}

const CalculationResult = ({ annualRate, monthlyPayment, term, targetAmount }: Props) => {
  const { calculateEarningsAmount, calculateDifferenceFromTargetAmount, calculateRecommendedMonthlyPayment } =
    useSavingsProducts();
  const estimatedEarningsAmount = calculateEarningsAmount(annualRate, monthlyPayment, term);
  const differenceFromTargetAmount = calculateDifferenceFromTargetAmount(targetAmount, estimatedEarningsAmount);
  const recommendedMonthlyPayment = calculateRecommendedMonthlyPayment(targetAmount, term, annualRate);

  return (
    <>
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`${estimatedEarningsAmount.toLocaleString()}원`}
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
            bottom={`${differenceFromTargetAmount.toLocaleString()}원`}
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
            bottom={`${recommendedMonthlyPayment.toLocaleString()}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />
    </>
  );
};

export default CalculationResult;
