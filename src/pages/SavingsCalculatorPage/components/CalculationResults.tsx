import { colors, ListRow } from 'tosslib';
import type { CalculationResults as Results } from '../types';
import { FadeInItem } from './FadeInItem';

interface CalculationResultsProps {
  results: Results | null;
}

const RESULT_ITEMS = [
  { key: 'expectedAmount', label: '예상 수익 금액' },
  { key: 'difference', label: '목표 금액과의 차이' },
  { key: 'recommendedMonthlyPayment', label: '추천 월 납입 금액' },
] as const;

export const CalculationResults = ({ results }: CalculationResultsProps) => {
  if (!results) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  return (
    <>
      {RESULT_ITEMS.map((item, index) => (
        <FadeInItem key={item.key} index={index}>
          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top={item.label}
                topProps={{ color: colors.grey600 }}
                bottom={`${results[item.key].toLocaleString()}원`}
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />
        </FadeInItem>
      ))}
    </>
  );
};
