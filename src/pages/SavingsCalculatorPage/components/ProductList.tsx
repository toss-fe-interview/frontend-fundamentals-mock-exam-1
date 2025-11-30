import { Assets, colors, ListRow } from 'tosslib';
import type { SavingsProduct } from '../../../queries/savingsProducts';
import { formatNumber } from '../../../utils/format';
import { formatAnnualRate, formatProductBottom } from '../utils';
import { EmptyListRow } from './EmptyListRow';

/**
 * 상품 정보 표시 스타일 상수
 */
const PRODUCT_STYLE = {
  name: { fontSize: 16, fontWeight: 'bold', color: colors.grey900 } as const,
  rate: { fontSize: 14, color: colors.blue600, fontWeight: 'medium' } as const,
  info: { fontSize: 13, color: colors.grey600 } as const,
} as const;

interface ProductListProps {
  /** 표시할 상품 목록 */
  products: SavingsProduct[];
  /** 현재 선택된 상품 ID */
  selectedProductId: string | null;
  /** 상품 선택 시 호출되는 콜백 */
  onSelectProduct: (productId: string) => void;
  /** 상품이 없을 때 표시할 메시지 */
  emptyMessage?: string;
}

/**
 * 적금 상품 목록을 표시하는 컴포넌트
 *
 * @example
 * ```tsx
 * <ProductList
 *   products={filteredProducts}
 *   selectedProductId={selectedId}
 *   onSelectProduct={handleSelect}
 *   emptyMessage="조건에 맞는 상품이 없습니다."
 * />
 * ```
 */
export function ProductList({
  products,
  selectedProductId,
  onSelectProduct,
  emptyMessage = '상품이 없습니다.',
}: ProductListProps) {
  if (products.length === 0) {
    return <EmptyListRow message={emptyMessage} />;
  }

  return (
    <>
      {products.map(product => {
        const minFormatted = formatNumber(product.minMonthlyAmount);
        const maxFormatted = formatNumber(product.maxMonthlyAmount);

        return (
          <ListRow
            key={product.id}
            contents={
              <ListRow.Texts
                type="3RowTypeA"
                top={product.name}
                topProps={PRODUCT_STYLE.name}
                middle={formatAnnualRate(product.annualRate)}
                middleProps={PRODUCT_STYLE.rate}
                bottom={formatProductBottom(minFormatted, maxFormatted, product.availableTerms)}
                bottomProps={PRODUCT_STYLE.info}
              />
            }
            right={selectedProductId === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
            onClick={() => onSelectProduct(product.id)}
          />
        );
      })}
    </>
  );
}
