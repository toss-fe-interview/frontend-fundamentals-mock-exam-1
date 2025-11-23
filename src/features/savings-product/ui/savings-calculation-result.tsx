import { useEffect, useState } from 'react';
import { ListRow, colors, Spacing, Border, ListHeader } from 'tosslib';
import { getSavingsProducts } from 'entities/savings-product/api';
import { formatCurrency } from 'shared/utils/formatter';
import { SavingsProductListItem } from './savings-product-list-item';

import type { SavingsProduct } from 'entities/savings-product/model';

interface SavingsCalculationResultProps {
  targetAmount: number;
  monthlyAmount: number;
  term: number;
  selectedSavingsProduct: SavingsProduct | null;
}

export const SavingsCalculationResult = ({
  targetAmount,
  monthlyAmount,
  term,
  selectedSavingsProduct,
}: SavingsCalculationResultProps) => {
  const [recommendedProducts, setRecommendedProducts] = useState<SavingsProduct[]>([]);

  useEffect(() => {
    (async () => {
      const savingsProducts = await getSavingsProducts();
      const filtered = savingsProducts.filter(savingsProduct => {
        const isAmountValid =
          savingsProduct.minMonthlyAmount < monthlyAmount && monthlyAmount < savingsProduct.maxMonthlyAmount;
        const isTermValid = savingsProduct.availableTerms === term;

        return isAmountValid && isTermValid;
      });
      const sorted = filtered.sort((a, b) => b.annualRate - a.annualRate);

      setRecommendedProducts(sorted.slice(0, 2));
    })();
  }, [monthlyAmount, term]);

  if (selectedSavingsProduct === null) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  const { annualRate } = selectedSavingsProduct;

  // 예상 수익 금액: 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
  const expectedAmount = Math.floor(monthlyAmount * term * (1 + annualRate * 0.5));

  // 목표 금액과의 차이: 목표 금액 - 예상 수익 금액
  const difference = targetAmount - expectedAmount;

  // 추천 월 납입 금액: 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))
  // 1,000원 단위로 반올림
  const recommendedMonthlyAmount = Math.round(targetAmount / (term * (1 + annualRate * 0.5)) / 1000) * 1000;

  return (
    <>
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`${formatCurrency(expectedAmount)}원`}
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
            bottom={`${formatCurrency(difference)}원`}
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
            bottom={`${formatCurrency(recommendedMonthlyAmount)}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />

      <Spacing size={12} />

      {recommendedProducts.map(savingsProduct => (
        <SavingsProductListItem
          key={savingsProduct.id}
          savingsProduct={savingsProduct}
          isSelected={selectedSavingsProduct.id === savingsProduct.id}
          onSelect={() => {}}
        />
      ))}
    </>
  );
};
