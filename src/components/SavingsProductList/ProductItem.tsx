import { ListRow, Assets, colors } from 'tosslib';
import { formatRate, formatAmountRange, formatTerm } from '../../utils/formatters';
import type { SavingsProduct } from '../../api/types';

interface ProductItemProps {
  product: SavingsProduct;
  isSelected: boolean;
  onClick: () => void;
}

export function ProductItem({ product, isSelected, onClick }: ProductItemProps) {
  return (
    <ListRow
      contents={
        <ListRow.Texts
          type="3RowTypeA"
          top={product.name}
          topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
          middle={formatRate(product.annualRate)}
          middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
          bottom={`${formatAmountRange(product.minMonthlyAmount, product.maxMonthlyAmount)} | ${formatTerm(product.availableTerms)}`}
          bottomProps={{ fontSize: 13, color: colors.grey600 }}
        />
      }
      right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
      onClick={onClick}
    />
  );
}
