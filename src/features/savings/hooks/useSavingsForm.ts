import { useState, useCallback } from 'react';
import { SAVINGS_CONSTANTS } from '../utils/constants';
import type { SavingsPeriod } from '../types/savings';

interface SavingsFormState {
  targetAmount: number;
  monthlyAmount: number;
  selectedPeriod: SavingsPeriod;
}

interface SavingsFormActions {
  setTargetAmount: (amount: number) => void;
  setMonthlyAmount: (amount: number) => void;
  setSelectedPeriod: (period: SavingsPeriod) => void;
  reset: () => void;
}

/**
 * 적금 폼 상태 관리 Hook
 * 폼 관련 상태와 액션을 한 곳에 모아 응집성을 높입니다.
 */
export function useSavingsForm(): SavingsFormState & SavingsFormActions {
  const [targetAmount, setTargetAmount] = useState(0);
  const [monthlyAmount, setMonthlyAmount] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState<SavingsPeriod>(SAVINGS_CONSTANTS.DEFAULT_PERIOD);

  const reset = useCallback(() => {
    setTargetAmount(0);
    setMonthlyAmount(0);
    setSelectedPeriod(SAVINGS_CONSTANTS.DEFAULT_PERIOD);
  }, []);

  return {
    targetAmount,
    monthlyAmount,
    selectedPeriod,
    setTargetAmount,
    setMonthlyAmount,
    setSelectedPeriod,
    reset,
  };
}
