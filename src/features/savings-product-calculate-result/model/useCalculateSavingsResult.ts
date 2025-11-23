import { savingsInputAtom } from '@/features/savings-product-input/model/savingsInput.atoms';
import { selectedSavingsProductAtom } from '@/features/savings-product-select/model/selectedSavingsProduct.atom';
import { useAtomValue } from 'jotai';
import { useMemo } from 'react';

/**
 * 적금 수익 계산 훅
 *
 * - 사용자가 선택한 적금 상품
 * - 사용자가 입력한 목표 금액, 월 납입액, 저축 기간
 * 에 따라 값이 달라짐
 *
 * @returns 예상 수익 금액, 목표 금액과의 차이, 추천 월 납입액
 */
export const useCalculateSavingsResult = () => {
  const selectedSavingsProduct = useAtomValue(selectedSavingsProductAtom);
  const { goalAmount: _goalAmount, monthlyAmount: _monthlyAmount, availableTerms } = useAtomValue(savingsInputAtom);

  const result = useMemo(() => {
    if (selectedSavingsProduct === null) return null;

    /** 목표 금액, 월 납입액 초기값 0으로 설정 */
    const goalAmount = _goalAmount ?? 0;
    const monthlyAmount = _monthlyAmount ?? 0;

    /** 연 이자율 퍼센트 단위 -> 소수점 단위로 변경 */
    const annualRate = selectedSavingsProduct.annualRate / 100;

    /** 예상 수익 금액 */
    const expectedReturnAmount = monthlyAmount * availableTerms * (1 + annualRate * 0.5);

    /** 목표 금액과의 차이 */
    const goalGap = goalAmount - expectedReturnAmount;

    /** 추천 월 납입 금액 - 1000원 단위 반올림 */
    const recommendMonthlyAmount = Math.round(((goalAmount / availableTerms) * (1 + annualRate * 0.5)) / 1000) * 1000;

    return {
      expectedReturnAmount,
      goalGap,
      recommendMonthlyAmount,
    };
  }, [selectedSavingsProduct, _goalAmount, _monthlyAmount, availableTerms]);

  return result;
};
