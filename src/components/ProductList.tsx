import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { fetchSavingsProducts } from 'api/saveingsApi';
import { Assets, colors, ListRow } from 'tosslib';
import { SavingsProduct } from 'types/savings';
import { formatAmountRange, formatTerm } from 'utils/formatting';

interface ProductListProps {
  savingInputs: {
    targetAmount: number | undefined;
    monthlyAmount: number | undefined;
    term: number;
  };
  selectedProduct: SavingsProduct | null;
  onProductSelect: (product: SavingsProduct) => void;
}

export function ProductList({ savingInputs, selectedProduct, onProductSelect }: ProductListProps) {
  const { monthlyAmount, term, targetAmount } = savingInputs;

  const { data: products } = useQuery<SavingsProduct[]>({
    queryKey: ['products'],
    queryFn: fetchSavingsProducts,
  });

  // 필터링된 상품 목록 (실시간 업데이트)
  const filteredProducts = useMemo(() => {
    if (!products) {
      return [];
    }

    // 입력값이 모두 없으면 전체 상품 표시
    const hasNoInput = monthlyAmount === undefined && targetAmount === undefined;
    if (hasNoInput) {
      return products;
    }

    return products.filter(p => {
      // 저축 기간 필터링 (입력값이 있을 때만 체크)
      const matchesTerm = p.availableTerms === term;
      console.log(p.availableTerms, term);
      // 월 납입액 필터링 (입력값이 있을 때만 체크)
      if (monthlyAmount !== undefined && monthlyAmount > 0) {
        const matchesAmount = monthlyAmount >= p.minMonthlyAmount && monthlyAmount <= p.maxMonthlyAmount;
        return matchesTerm && matchesAmount;
      }

      // 월 납입액이 없으면 저축 기간만 체크
      return matchesTerm;
    });
  }, [products, monthlyAmount, targetAmount, term]);

  // 조건에 맞는 상품이 없을 때
  if (filteredProducts.length === 0 && products && products.length > 0) {
    return (
      <ListRow
        contents={
          <ListRow.Texts
            type="1RowTypeA"
            top="조건에 맞는 적금 상품이 없습니다."
            topProps={{ color: colors.grey600 }}
          />
        }
      />
    );
  }

  return (
    <div style={{ cursor: 'pointer' }}>
      {filteredProducts?.map(product => {
        const isSelected = selectedProduct?.id === product.id;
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
                bottom={`${formatAmountRange(product.minMonthlyAmount, product.maxMonthlyAmount)} | ${formatTerm(product.availableTerms)}`}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
            }
            right={isSelected && <Assets.Icon name="icon-check-circle-green" />}
            onClick={() => onProductSelect(product)}
          />
        );
      })}
    </div>
  );
}
