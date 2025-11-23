import { Assets, ListRow, colors } from 'tosslib';
import type { SavingsProduct } from '../../savings-calculator/types';

interface ProductCardProps {
  product: SavingsProduct;
  isSelected: boolean;
  onClick: () => void;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 }).format(amount) + '원';

export function ProductCard({ product, isSelected, onClick }: ProductCardProps) {
  const { name, annualRate, minMonthlyAmount, maxMonthlyAmount, availableTerms } = product;
  const top = name;
  const middle = `연 이자율: ${annualRate}%`;
  const bottom = `${formatCurrency(minMonthlyAmount)} ~ ${formatCurrency(maxMonthlyAmount)} | ${availableTerms}개월`;

  return (
    <ListRow
      contents={
        <ListRow.Texts
          type="3RowTypeA"
          top={top}
          topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
          middle={middle}
          middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
          bottom={bottom}
          bottomProps={{ fontSize: 13, color: colors.grey600 }}
        />
      }
      right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
      onClick={onClick}
    />
  );
}
