import { Assets, colors, ListHeader, ListRow, Spacing } from 'tosslib';
import { useRecommendSavingsProducts } from '../model/useRecommendSavingsProducts';
import { useAtomValue } from 'jotai';
import { selectedSavingsProductAtom } from '@/features/savings-product-select/model/selectedSavingsProduct.atom';

export default function RecommendSavingsProducts() {
  const selectedSavingsProduct = useAtomValue(selectedSavingsProductAtom);

  const recommendations = useRecommendSavingsProducts();

  return (
    <>
      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />
      {recommendations.map(recommend => (
        <ListRow
          contents={
            <ListRow.Texts
              type="3RowTypeA"
              top={recommend.name}
              topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
              middle={`연 이자율: ${recommend.annualRate}%`}
              middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
              bottom={`${recommend.minMonthlyAmount.toLocaleString('ko-KR')}원 ~ ${recommend.maxMonthlyAmount.toLocaleString('ko-KR')}원 | ${recommend.availableTerms}개월`}
              bottomProps={{ fontSize: 13, color: colors.grey600 }}
            />
          }
          right={selectedSavingsProduct?.id === recommend.id ? <Assets.Icon name="icon-check-circle-green" /> : null}
        />
      ))}
    </>
  );
}
