import { Assets, colors, ListRow } from 'tosslib';
import type { SavingsProduct } from '../types';
import { formatCurrency } from '../utils/formatters';

interface ProductListProps {
  products: SavingsProduct[];
  selectedProductId: string | null;
  onSelectProduct: (id: string) => void;
}

export function ProductList({ products, selectedProductId, onSelectProduct }: ProductListProps) {
  if (products.length === 0) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="조건에 맞는 상품이 없습니다." />} />;
  }

  return (
    <>
      {products.map(product => {
        const isSelected = selectedProductId === product.id;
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
            onClick={() => onSelectProduct(product.id)}
          />
        );
      })}
    </>
  );
}
