import { Assets, colors, ListRow } from 'tosslib';
import { SavingsProduct } from '../types';
import { formatCurrency } from 'shared/utils/format';

interface ProductItemProps {
  product: SavingsProduct;
  isSelected?: boolean;
  onClick?: () => void;
}

export function ProductItem({ product, isSelected = false, onClick }: ProductItemProps) {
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
      right={isSelected && <Assets.Icon name="icon-check-circle-green" />}
      onClick={onClick}
    />
  );
}
