import { ListRow, colors, Spacing } from 'tosslib';
import type { CalculationResult } from '../../savings-calculator/types';

interface CalculationSummaryProps {
  result: CalculationResult;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 }).format(amount) + '원';

export function CalculationSummary({ result }: CalculationSummaryProps) {
  const diff = result.diffFromTarget;
  const diffAbs = Math.abs(diff);
  const diffText =
    diff > 0
      ? `목표까지 아직 ${formatCurrency(diffAbs)}가 부족해요.`
      : diff < 0
      ? `목표보다 ${formatCurrency(diffAbs)}를 더 모을 수 있어요.`
      : '목표 금액과 정확히 일치해요.';

  return (
    <>
      <Spacing size={8} />
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={formatCurrency(result.finalAmount)}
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
            bottom={diffText}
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
            bottom={formatCurrency(result.recommendedMonthlyAmount)}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />
    </>
  );
}


