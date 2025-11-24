import { Assets, colors, ListRow } from 'tosslib';
import type { SavingsProduct } from '../types/domain';
import { formatAmountRange, formatPeriod, formatRate } from '../utils/formatter';

interface ProductItemProps {
  product: SavingsProduct;
  isSelected: boolean;
  onSelect: (productId: string) => void;
}

/**
 * 개별 적금 상품을 표시하는 컴포넌트
 *
 * @param product - 표시할 상품 정보
 * @param isSelected - 선택 여부
 * @param onSelect - 선택 시 호출될 콜백
 */
export function ProductItem({ product, isSelected, onSelect }: ProductItemProps) {
  return (
    <ListRow
      contents={
        <ListRow.Texts
          type="3RowTypeA"
          top={product.name}
          topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
          middle={`연 이자율: ${formatRate(product.annualRate)}`}
          middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
          bottom={`${formatAmountRange(product.minMonthlyAmount, product.maxMonthlyAmount)} | ${formatPeriod(product.availableTerms)}`}
          bottomProps={{ fontSize: 13, color: colors.grey600 }}
        />
      }
      right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
      onClick={() => onSelect(product.id)}
    />
  );
}
