import { ChangeEvent, useState } from 'react';
import { handleNumberInput } from '../../../utils/format';
import { DEFAULT_INPUT_VALUES } from '../constants';

interface SavingsInputs {
  targetAmount: number;
  monthlyAmount: number;
  term: number;
}

interface SavingsInputSetters {
  setTargetAmount: (e: ChangeEvent<HTMLInputElement>) => void;
  setMonthlyAmount: (e: ChangeEvent<HTMLInputElement>) => void;
  setTerm: (value: number) => void;
}

/**
 * 적금 계산기 입력값 상태 관리 훅
 * @returns [inputs, handlers] - useState 패턴과 동일한 튜플 형태
 */
export function useSavingsInputs(): [SavingsInputs, SavingsInputSetters] {
  const [targetAmount, setTargetAmount] = useState(DEFAULT_INPUT_VALUES.targetAmount);
  const [monthlyAmount, setMonthlyAmount] = useState(DEFAULT_INPUT_VALUES.monthlyAmount);
  const [term, setTerm] = useState(DEFAULT_INPUT_VALUES.term);

  const inputs: SavingsInputs = {
    targetAmount,
    monthlyAmount,
    term,
  };

  const setters: SavingsInputSetters = {
    setTargetAmount: e => handleNumberInput(e.target.value, setTargetAmount),
    setMonthlyAmount: e => handleNumberInput(e.target.value, setMonthlyAmount),
    setTerm,
  };

  return [inputs, setters];
}
