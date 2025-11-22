import { colors, ListRow } from 'tosslib';
import { useSavingsProductsQuery } from '../api/queries';
import { formatCurrency } from 'shared/lib/formatters';

/**
 * 적금 상품 목록을 표시하는 컴포넌트
 *
 * useSavingsProductsQuery를 통해 상품 데이터를 가져와 ListRow로 렌더링합니다.
 * Suspense 경계 내부에서 사용되어야 합니다.
 */
export function ProductList() {
  const { data: products } = useSavingsProductsQuery();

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
