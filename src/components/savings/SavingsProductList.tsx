import { Assets, ListRow, colors } from 'tosslib';
import type { SavingsProduct } from '../../domain/savings';
import { formatCurrency } from '../../utils/number';

interface SavingsProductListProps {
  products: SavingsProduct[];
  selectedProductId: string | null;
  onSelect?: (id: string) => void;
}

const formatInterestRate = (rate: number) => `연 이자율: ${rate}%`;

export function SavingsProductList({ products, selectedProductId, onSelect }: SavingsProductListProps) {
  return (
    <>
      {products.map(product => {
        const interestText = formatInterestRate(product.interestRate);
        const rangeText = `${formatCurrency(product.minDeposit)} ~ ${formatCurrency(product.maxDeposit)} | ${
          product.termMonths
        }개월`;

        const isSelected = product.id === selectedProductId;

        return (
          <ListRow
            key={product.id}
            contents={
              <ListRow.Texts
                type="3RowTypeA"
                top={product.name}
                topProps={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: colors.grey900,
                }}
                middle={interestText}
                middleProps={{
                  fontSize: 14,
                  color: colors.blue600,
                  fontWeight: 'medium',
                }}
                bottom={rangeText}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
            }
            onClick={onSelect ? () => onSelect(product.id) : undefined}
            right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
          />
        );
      })}
    </>
  );
}
