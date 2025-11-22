import { colors, ListRow } from 'tosslib';
import { SavingsProduct } from '../model/types';
import { formatCurrency } from 'shared/lib/formatters';

/**
 * 적금 상품 목록을 표시하는 컴포넌트
 *
 * Props로 전달받은 상품 목록을 ListRow로 렌더링합니다.
 *
 * @param products - 표시할 적금 상품 목록
 */
interface ProductListProps {
  products: SavingsProduct[];
}

export function ProductList({ products }: ProductListProps) {
  return (
    <>
      {products.map(product => (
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
          onClick={() => {}}
        />
      ))}
    </>
  );
}
