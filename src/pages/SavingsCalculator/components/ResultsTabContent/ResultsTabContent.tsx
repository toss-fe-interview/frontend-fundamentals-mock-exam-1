import { Border, colors, ListHeader, ListRow, Spacing } from 'tosslib';
import { formatNumber } from '../../utils';
import { useSavingsCalculatorContext } from '../../contexts/SavingsCalculatorContext';
import { RecommendedProductList } from './components';

export default function ResultsTabContent() {
  const { selectedProduct, calculations } = useSavingsCalculatorContext();

  // NOTE: 상품을 선택하지 않았거나 계산 결과가 없으면 빈 화면을 반환
  if (!selectedProduct || !calculations) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  return (
    <>
      <Spacing size={8} />

      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`${formatNumber(calculations.expectedAmount)}원`}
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
            bottom={`${calculations.difference > 0 ? '+' : ''}${formatNumber(calculations.difference)}원`}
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
            bottom={`${formatNumber(calculations.recommendedMonthly)}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />

      <Spacing size={12} />

      {/* NOTE: 추천 상품 목록 */}
      <RecommendedProductList />
    </>
  );
}
