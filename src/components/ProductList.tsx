import { Assets, colors, ListRow } from 'tosslib';

interface Product {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

interface ProductListProps {
  products: Product[];
  selectedProductId?: string;
  onSelectProduct?: (productId: string) => void;
}

export function ProductList({ products, selectedProductId, onSelectProduct }: ProductListProps) {
  if (!products || products.length === 0) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품 정보를 불러오는 중..." />} />;
  }

  return (
    <>
      {products.map((product) => (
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
          right={selectedProductId === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
          onClick={() => onSelectProduct?.(product.id)}
        />
      ))}
    </>
  );
}
