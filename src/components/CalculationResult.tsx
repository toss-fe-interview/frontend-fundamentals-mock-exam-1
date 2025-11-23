import { Assets, Border, colors, ListHeader, ListRow, Spacing } from 'tosslib';

interface Product {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

interface CalculationResultProps {
  goalAmount: string;
  monthlyPayment: string;
  period: number;
  selectedProduct?: Product;
  products: Product[];
}

export function CalculationResult({ goalAmount, monthlyPayment, period, selectedProduct, products }: CalculationResultProps) {
  // 콤마 제거하고 숫자로 변환
  console.log(goalAmount, monthlyPayment, period, selectedProduct, products);
  const parseAmount = (value: string) => {
    const num = parseInt(value.replace(/,/g, ''), 10);
    return isNaN(num) ? 0 : num;
  };

  const goalAmountNum = parseAmount(goalAmount);
  const monthlyPaymentNum = parseAmount(monthlyPayment);

  // 선택된 상품이 없으면 안내 메시지 표시
  if (!selectedProduct) {
    return (
      <>
        <Spacing size={8} />
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
      </>
    );
  }

  const annualRate = selectedProduct.annualRate / 100; // 퍼센트를 소수로 변환

  // 예상 수익 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
  const expectedProfit = Math.round(monthlyPaymentNum * period * (1 + annualRate * 0.5));

  // 목표 금액과의 차이 = 목표 금액 - 예상 수익 금액
  const goalDifference = goalAmountNum - expectedProfit;

  // 추천 월 납입 금액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))
  const recommendedMonthlyPayment = Math.round(goalAmountNum / (period * (1 + annualRate * 0.5)) / 1000) * 1000;

  // 추천 상품 목록: 추천 월 납입 금액이 범위 내에 있는 상품들
  const recommendedProducts = products
    .filter(
      (product) =>
        recommendedMonthlyPayment >= product.minMonthlyAmount &&
        recommendedMonthlyPayment <= product.maxMonthlyAmount &&
        product.availableTerms === period
    )
    .sort((a, b) => b.annualRate - a.annualRate) // 연 이자율 높은 순으로 정렬
    .slice(0, 2); // 상위 2개만 선택

  return (
    <>
      <Spacing size={8} />

      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`${expectedProfit.toLocaleString()}원`}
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
            bottom={`${goalDifference >= 0 ? '' : '-'}${Math.abs(goalDifference).toLocaleString()}원`}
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
            bottom={`${recommendedMonthlyPayment.toLocaleString()}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {recommendedProducts.length > 0 ? (
        recommendedProducts.map((product) => (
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
            right={selectedProduct?.id === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
            onClick={() => {}}
          />
        ))
      ) : (
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="추천 상품이 없습니다." />} />
      )}

      <Spacing size={40} />
    </>
  );
}
