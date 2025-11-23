import { Assets, Border, colors, ListHeader, ListRow, Spacing } from 'tosslib';
import { Product } from 'types/product';

interface CalculationResultProps {
  product: Product | undefined;
  goalAmount: number;
  monthlyAmount: number;
  term: number;
  filteredProducts: Product[] | undefined;
  onSelectProduct: (product: Product) => void;
}

export function CalculationResult({
  product,
  goalAmount,
  monthlyAmount,
  term,
  filteredProducts,
  onSelectProduct,
}: CalculationResultProps) {
  if (!product) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  const annualRate = product.annualRate / 100;

  // 예상 수익 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
  const expectedAmount = monthlyAmount * term * (1 + annualRate * 0.5);

  // 목표 금액과의 차이 = 목표 금액 - 예상 수익 금액
  const difference = goalAmount - expectedAmount;

  // 추천 월 납입 금액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5)), 1000원 단위 반올림
  const recommendedMonthly = Math.round(goalAmount / (term * (1 + annualRate * 0.5)) / 1000) * 1000;

  // 조건에 맞는 상품 중 연 이자율이 높은 순으로 2개 추천
  const recommendedProducts = filteredProducts?.sort((a, b) => b.annualRate - a.annualRate).slice(0, 2);

  return (
    <>
      <Spacing size={8} />
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`${expectedAmount.toLocaleString('ko-KR')}원`}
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
            bottom={`${difference.toLocaleString('ko-KR')}원`}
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
            bottom={`${recommendedMonthly.toLocaleString('ko-KR')}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {recommendedProducts?.map((p, i) => (
        <ListRow
          key={i}
          contents={
            <ListRow.Texts
              type="3RowTypeA"
              top={p.name}
              topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
              middle={`연 이자율: ${p.annualRate}%`}
              middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
              bottom={`${p.minMonthlyAmount.toLocaleString('ko-KR')}원 ~ ${p.maxMonthlyAmount.toLocaleString('ko-KR')}원 | ${p.availableTerms}개월`}
              bottomProps={{ fontSize: 13, color: colors.grey600 }}
            />
          }
          right={p.id === product?.id && <Assets.Icon name="icon-check-circle-green" />}
          onClick={() => onSelectProduct(p)}
        />
      ))}

      <Spacing size={40} />
    </>
  );
}
