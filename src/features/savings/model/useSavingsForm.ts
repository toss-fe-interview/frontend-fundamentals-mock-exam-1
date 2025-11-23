import { useState, useCallback, ChangeEvent } from 'react';
import { formatCurrency, parseCurrency } from 'shared/lib/formatters';

/**
 * 적금 계산기 폼 상태
 */
export interface SavingsFormState {
  /** 목표 금액 (포맷팅된 문자열, 예: "1,000,000") */
  targetAmount: string;
  /** 월 납입액 (포맷팅된 문자열, 예: "100,000") */
  monthlyAmount: string;
  /** 저축 기간 (개월) */
  savingPeriod: number;
}

/**
 * 적금 계산기 폼 상태를 관리하는 커스텀 훅
 *
 * 사용자 입력값을 관리하고 자동 포맷팅을 제공합니다.
 * - 숫자 필드: 입력 시 자동으로 천단위 콤마 추가
 * - 숫자가 아닌 문자는 자동 제거
 *
 * @returns 폼 상태와 변경 핸들러
 *
 * @example
 * const { formState, handleTargetAmountChange, handleMonthlyAmountChange, handleSavingPeriodChange } =
 *   useSavingsForm();
 *
 * <TextField
 *   value={formState.targetAmount}
 *   onChange={handleTargetAmountChange}
 * />
 */
export function useSavingsForm() {
  const [formState, setFormState] = useState<SavingsFormState>({
    targetAmount: '',
    monthlyAmount: '',
    savingPeriod: 12, // 기본값: 12개월
  });

  /**
   * 목표 금액 변경 핸들러
   * 숫자만 입력 가능하고 자동으로 천단위 콤마가 추가됩니다.
   */
  const handleTargetAmountChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, ''); // 숫자만 추출
    const numericValue = parseCurrency(rawValue);

    setFormState(prev => ({
      ...prev,
      targetAmount: numericValue > 0 ? formatCurrency(numericValue) : '',
    }));
  }, []);

  /**
   * 월 납입액 변경 핸들러
   * 숫자만 입력 가능하고 자동으로 천단위 콤마가 추가됩니다.
   */
  const handleMonthlyAmountChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, ''); // 숫자만 추출
    const numericValue = parseCurrency(rawValue);

    setFormState(prev => ({
      ...prev,
      monthlyAmount: numericValue > 0 ? formatCurrency(numericValue) : '',
    }));
  }, []);

  /**
   * 저축 기간 변경 핸들러
   */
  const handleSavingPeriodChange = useCallback((value: number) => {
    setFormState(prev => ({
      ...prev,
      savingPeriod: value,
    }));
  }, []);

  return {
    formState,
    handleTargetAmountChange,
    handleMonthlyAmountChange,
    handleSavingPeriodChange,
  };
}
