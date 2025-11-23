import { useMemo, useState } from 'react';

export function useSavingsForm() {
  const [goalAmount, setGoalAmount] = useState('');
  const [monthlyAmount, setMonthlyAmount] = useState('');
  const [termMonths, setTermMonths] = useState(12);

  const monthlyAmountNumber = useMemo(() => {
    if (monthlyAmount.trim() === '') {
      return null;
    }

    const digits = monthlyAmount.replace(/,/g, '');
    const raw = Number(digits);
    if (Number.isNaN(raw) || raw <= 0) {
      return null;
    }

    return raw;
  }, [monthlyAmount]);

  return {
    goalAmount,
    monthlyAmount,
    termMonths,
    monthlyAmountNumber,
    setGoalAmount,
    setMonthlyAmount,
    setTermMonths,
  };
}
