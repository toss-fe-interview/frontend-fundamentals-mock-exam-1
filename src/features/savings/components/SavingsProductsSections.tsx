import { ListRow, Spacing, colors } from 'tosslib';
import { useSavingsProducts } from '../hooks/useSavingsProducts';

export function SavingsProductsSection() {
  const { products, loading, error } = useSavingsProducts();

  return (
    <>
      <Spacing size={8} />

      {loading && <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 불러오는 중입니다..." />} />}
      {error && <ListRow contents={<ListRow.Texts type="1RowTypeA" top={error} />} />}

      {!loading &&
        !error &&
        products.map(product => (
          <ListRow
            key={product.id}
            contents={
              <ListRow.Texts
                type="3RowTypeA"
                top={product.name}
                topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                middle={`연 이자율: ${product.annualRate}%`}
                middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                bottom={`${product.minMonthlyAmount.toLocaleString()}원 ~ ${product.maxMonthlyAmount.toLocaleString()}원 | ${product.availableTerms}개월`}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
            }
            onClick={() => {}}
          />
        ))}
    </>
  );
}
