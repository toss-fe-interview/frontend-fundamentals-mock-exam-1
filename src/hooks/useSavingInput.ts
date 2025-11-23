import { useState } from 'react';

export function useSavingInputs() {
  const [targetAmount, setTargetAmount] = useState<number | undefined>(undefined); // 목표 금액
  const [monthlyAmount, setMonthlyAmount] = useState<number | undefined>(undefined); // 월 납입액
  const [term, setTerm] = useState<number>(12); // 저축 기간, 기본 12개월

  return {
    targetAmount,
    setTargetAmount,
    monthlyAmount,
    setMonthlyAmount,
    term,
    setTerm,
  };
}
