import type { SavingsProduct } from '../types/savings';
import { Assets, Border, colors, ListHeader, ListRow, Spacing } from 'tosslib';
import { formatCurrency, formatProductSummary, formatSignedCurrency } from '../utils/format';

export type ResultsTabProps = {
  selectedProduct: SavingsProduct | null;
  finalAmount: number | null;
  diffFromGoal: number | null;
  recommendedMonthly: number | null;
  recommendedProducts: SavingsProduct[];
  selectedProductId: string | null;
  onSelectProduct: (productId: string) => void;
};

export const ResultsTab = ({
  selectedProduct,
  finalAmount,
  diffFromGoal,
  recommendedMonthly,
  recommendedProducts,
  selectedProductId,
  onSelectProduct,
}: ResultsTabProps) => {
  return (
    <>
      {selectedProduct == null && (
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
      )}

      {selectedProduct != null && (
        <>
          <Spacing size={8} />

          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top="예상 수익 금액"
                topProps={{ color: colors.grey600 }}
                bottom={finalAmount != null ? formatCurrency(finalAmount) : '-'}
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />
          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top="목표 금액과의 차이"
                topProps={{ color: colors.grey600 }}
                bottom={
                  diffFromGoal != null ? formatSignedCurrency(diffFromGoal) : '-'
                }
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />
          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top="추천 월 납입 금액"
                topProps={{ color: colors.grey600 }}
                bottom={
                  recommendedMonthly != null
                    ? formatCurrency(recommendedMonthly)
                    : '-'
                }
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />
        </>
      )}

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader
        title={
          <ListHeader.TitleParagraph fontWeight="bold">
            추천 상품 목록
          </ListHeader.TitleParagraph>
        }
      />
      <Spacing size={12} />

      {recommendedProducts.map(product => (
        <ListRow
          key={product.id}
          contents={
            <ListRow.Texts
              type="3RowTypeA"
              top={product.name}
              topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
              middle={`연 이자율: ${product.annualRate}%`}
              middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
              bottom={formatProductSummary(product)}
              bottomProps={{ fontSize: 13, color: colors.grey600 }}
            />
          }
          right={
            selectedProductId === product.id ? (
              <Assets.Icon name="icon-check-circle-green" />
            ) : undefined
          }
          onClick={() => {
            onSelectProduct(product.id);
          }}
        />
      ))}
    </>
  );
};
