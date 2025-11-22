import { colors, ListRow, Spacing, Border, ListHeader } from 'tosslib';
import { SavingsProduct } from '../model/types';
import { formatCurrency, parseCurrency } from 'shared/lib/formatters';
import {
  calculateExpectedAmount,
  calculateDifference,
  calculateRecommendedMonthly,
} from 'features/savings/lib/calculations';
import { getTopProductsByRate } from 'features/savings/lib/getTopProducts';
import { ProductList } from './ProductList';

/**
 * 계산 결과 표시 컴포넌트
 *
 * 선택된 상품이 있으면 계산 결과를 표시하고,
 * 없으면 "상품을 선택해주세요" 메시지를 표시합니다.
 */
interface CalculationResultProps {
  /** 선택된 상품 (null이면 미선택 상태) */
  selectedProduct: SavingsProduct | null;
  /** 목표 금액 (포맷팅된 문자열) */
  targetAmount: string;
  /** 월 납입액 (포맷팅된 문자열) */
  monthlyAmount: string;
  /** 저축 기간 (개월) */
  savingPeriod: number;
  /** 필터링된 상품 목록 (추천 상품용) */
  filteredProducts: SavingsProduct[];
  /** 선택된 상품 ID */
  selectedProductId: string | null;
  /** 상품 선택 핸들러 */
  onProductSelect: (productId: string) => void;
}

export function CalculationResult({
  selectedProduct,
  targetAmount,
  monthlyAmount,
  savingPeriod,
  filteredProducts,
  selectedProductId,
  onProductSelect,
}: CalculationResultProps) {
  // 추천 상품 목록 (연 이자율 상위 2개)
  const topProducts = getTopProductsByRate(filteredProducts, 2);

  // 상품이 선택되지 않은 경우
  if (!selectedProduct) {
    return (
      <>
        <Spacing size={8} />
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
        <Spacing size={8} />
        <Border height={16} />
        <Spacing size={8} />

        <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
        <Spacing size={12} />

        <ProductList products={topProducts} selectedProductId={selectedProductId} onProductSelect={onProductSelect} />

        <Spacing size={40} />
      </>
    );
  }

  // 숫자로 변환
  const targetAmountNum = parseCurrency(targetAmount);
  const monthlyAmountNum = parseCurrency(monthlyAmount);

  // 계산 수행
  const expectedAmount = calculateExpectedAmount(monthlyAmountNum, savingPeriod, selectedProduct.annualRate);
  const difference = calculateDifference(targetAmountNum, expectedAmount);
  const recommendedMonthly = calculateRecommendedMonthly(targetAmountNum, savingPeriod, selectedProduct.annualRate);

  // 차이 금액 포맷팅 (부호 포함)
  const formattedDifference =
    difference >= 0 ? `-${formatCurrency(Math.abs(difference))}원` : `+${formatCurrency(Math.abs(difference))}원`;

  return (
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
            bottom={formattedDifference}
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
            bottom={`${formatCurrency(recommendedMonthly)}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      <ProductList products={topProducts} selectedProductId={selectedProductId} onProductSelect={onProductSelect} />

      <Spacing size={40} />
    </>
  );
}
