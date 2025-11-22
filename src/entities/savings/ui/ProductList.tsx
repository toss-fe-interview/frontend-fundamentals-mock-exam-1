import { colors, ListRow, Assets } from 'tosslib';
import { SavingsProduct } from '../model/types';
import { formatCurrency } from 'shared/lib/formatters';

/**
 * 적금 상품 목록을 표시하는 컴포넌트
 *
 * Props로 전달받은 상품 목록을 ListRow로 렌더링합니다.
 * 선택된 상품은 체크 아이콘으로 표시됩니다.
 *
 * @param products - 표시할 적금 상품 목록
 * @param selectedProductId - 선택된 상품 ID
 * @param onProductSelect - 상품 선택 핸들러
 */
interface ProductListProps {
  products: SavingsProduct[];
  selectedProductId: string | null;
  onProductSelect: (productId: string) => void;
}

export function ProductList({ products, selectedProductId, onProductSelect }: ProductListProps) {
  return (
    <>
      {products.map(product => {
        const isSelected = product.id === selectedProductId;

        return (
          <ListRow
            key={product.id}
            contents={
              <ListRow.Texts
                type="3RowTypeA"
                top={product.name}
                topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                middle={`연 이자율: ${product.annualRate}%`}
                middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                bottom={`${formatCurrency(product.minMonthlyAmount)}원 ~ ${formatCurrency(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
            }
            right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
            onClick={() => onProductSelect(product.id)}
          />
        );
      })}
    </>
  );
}
