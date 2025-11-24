import { Border, colors, ListHeader, ListRow, Spacing } from 'tosslib';
import type { SavingsProduct, SavingsGoal } from '../types/domain';
import { calculateResults } from '../utils/calculator';
import { formatCurrency } from '../utils/formatter';
import { filterProductsByGoal } from '../utils/productFilter';
import { getTopProducts, sortByAnnualRate } from '../utils/productSorter';
import { ProductItem } from './ProductItem';

interface CalculationResultProps {
  selectedProduct: SavingsProduct | null;
  goal: SavingsGoal;
  allProducts: SavingsProduct[];
  selectedProductId: string | null;
  onSelectProduct: (productId: string) => void;
}

/**
 * 계산 결과를 표시하는 컴포넌트
 *
 * @param selectedProduct - 선택된 상품
 * @param goal - 저축 목표
 * @param allProducts - 전체 상품 목록
 * @param selectedProductId - 선택된 상품 ID
 * @param onSelectProduct - 상품 선택 콜백
 */
export function CalculationResult({
  selectedProduct,
  goal,
  allProducts,
  selectedProductId,
  onSelectProduct,
}: CalculationResultProps) {
  // 상품이 선택되지 않은 경우
  if (!selectedProduct) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  // 계산 결과 생성
  const result = calculateResults(selectedProduct, goal);

  // 추천 상품 목록 생성 (조건에 맞는 상품 중 연이자율 상위 2개)
  const filteredProducts = filterProductsByGoal(allProducts, goal);
  const sortedProducts = sortByAnnualRate(filteredProducts);
  const recommendedProducts = getTopProducts(sortedProducts, 2);

  return (
    <>
      <Spacing size={8} />

      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`${formatCurrency(result.expectedAmount)}원`}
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
            bottom={`${result.differenceFromGoal >= 0 ? '+' : ''}${formatCurrency(result.differenceFromGoal)}원`}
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
            bottom={`${formatCurrency(result.recommendedMonthlyAmount)}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {recommendedProducts.map(product => (
        <ProductItem
          key={product.id}
          product={product}
          isSelected={product.id === selectedProductId}
          onSelect={onSelectProduct}
        />
      ))}

      <Spacing size={40} />
    </>
  );
}
