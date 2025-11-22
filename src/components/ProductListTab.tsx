import { Assets, colors, ListRow } from 'tosslib';
import { SavingsProduct } from '../types/savingsProduct';

interface ProductListTabProps {
  filteredProducts: SavingsProduct[];
  selectedProduct: SavingsProduct | null;
  onProductSelect: (product: SavingsProduct) => void;
}

export function ProductListTab({ filteredProducts, selectedProduct, onProductSelect }: ProductListTabProps) {
  return (
    <>
      {filteredProducts.map(product => (
        <ListRow
          key={product.id}
          contents={
            <ListRow.Texts
              type="3RowTypeA"
              top={product.name}
              topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
              middle={`연 이자율: ${product.annualRate}%`}
              middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
              bottom={`${product.minMonthlyAmount.toLocaleString('ko-KR')}원 ~ ${product.maxMonthlyAmount.toLocaleString('ko-KR')}원 | ${product.availableTerms}개월`}
              bottomProps={{ fontSize: 13, color: colors.grey600 }}
            />
          }
          right={
            <Assets.Icon name={selectedProduct?.id === product.id ? 'icon-check-circle-green' : 'icon-check-circle'} />
          }
          onClick={() => onProductSelect(product)}
        />
      ))}
    </>
  );
}
