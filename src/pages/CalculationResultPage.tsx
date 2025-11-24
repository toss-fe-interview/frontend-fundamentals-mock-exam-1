import { CalculationResult } from '../components/CalculationResult';
import { useSavings } from '../contexts/SavingsContext';
import type { SavingsGoal } from '../types/domain';

/**
 * 계산 결과 페이지
 *
 * 선택한 상품과 저축 목표를 기반으로 계산된 결과를 표시합니다.
 * 예상 수익 금액, 목표와의 차이, 권장 월 납입액 등을 보여주며,
 * 이자율 상위 2개의 추천 상품 목록도 제공합니다.
 */
export function CalculationResultPage() {
  const { products, selectedProduct, selectedProductId, savingsGoal, handleSelectProduct } = useSavings();

  const completeSavingsGoal: SavingsGoal = {
    targetAmount: savingsGoal.targetAmount ?? 0,
    monthlyAmount: savingsGoal.monthlyAmount ?? 0,
    savingPeriod: savingsGoal.savingPeriod ?? 12,
  };

  return (
    <CalculationResult
      selectedProduct={selectedProduct}
      goal={completeSavingsGoal}
      allProducts={products}
      selectedProductId={selectedProductId}
      onSelectProduct={handleSelectProduct}
    />
  );
}
