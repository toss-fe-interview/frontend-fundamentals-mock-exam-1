import { useMemo } from 'react';
import { Assets, colors, ListRow } from 'tosslib';
import type { SavingsProduct } from '../types/savings';
import { formatInterestRate, formatProductInfo } from '../utils/formatter';

interface ProductRowProps {
  product: SavingsProduct;
  isSelected?: boolean;
  onClick?: () => void;
}

/**
 * 적금 상품 행 컴포넌트
 * 상품 정보를 표시하고 선택 상태를 나타냅니다.
 */
export function ProductRow({ product, isSelected = false, onClick }: ProductRowProps) {
  const productDescription = useMemo(
    () =>
      `${product.name}, 연 이자율 ${formatInterestRate(product.annualRate)}, ${formatProductInfo(product.minMonthlyAmount, product.maxMonthlyAmount, product.availableTerms)}`,
    [product.name, product.annualRate, product.minMonthlyAmount, product.maxMonthlyAmount, product.availableTerms]
  );
  const selectionStatus = isSelected ? '선택됨' : '선택 안 됨';

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${productDescription}, ${selectionStatus}`}
      aria-pressed={isSelected}
      onKeyDown={handleKeyDown}
    >
      <ListRow
        contents={
          <ListRow.Texts
            type="3RowTypeA"
            top={product.name}
            topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
            middle={`연 이자율: ${formatInterestRate(product.annualRate)}`}
            middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
            bottom={formatProductInfo(product.minMonthlyAmount, product.maxMonthlyAmount, product.availableTerms)}
            bottomProps={{ fontSize: 13, color: colors.grey600 }}
          />
        }
        right={isSelected ? <Assets.Icon name="icon-check-circle-green" aria-hidden="true" /> : undefined}
        onClick={onClick}
      />
    </div>
  );
}
