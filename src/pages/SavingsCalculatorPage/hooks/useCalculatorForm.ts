import { useState, useCallback } from 'react';
import type { SavingPeriod } from '../types';
import { parseNumberFromString, isSavingPeriod } from '../utils';
import { DEFAULT_SAVING_PERIOD } from '../constants';

export const useCalculatorForm = () => {
  const [targetAmount, setTargetAmount] = useState<number>(0);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);
  const [savingPeriod, setSavingPeriod] = useState<SavingPeriod>(DEFAULT_SAVING_PERIOD);

  const handleTargetAmountChange = useCallback((value: string | React.ChangeEvent<HTMLInputElement>) => {
    const stringValue = typeof value === 'string' ? value : value.target.value;
    setTargetAmount(parseNumberFromString(stringValue));
  }, []);

  const handleMonthlyPaymentChange = useCallback((value: string | React.ChangeEvent<HTMLInputElement>) => {
    const stringValue = typeof value === 'string' ? value : value.target.value;
    setMonthlyPayment(parseNumberFromString(stringValue));
  }, []);

  const handleSavingPeriodChange = useCallback((value: unknown) => {
    if (isSavingPeriod(value)) {
      setSavingPeriod(value);
    }
  }, []);

  return {
    targetAmount,
    monthlyPayment,
    savingPeriod,
    handleTargetAmountChange,
    handleMonthlyPaymentChange,
    handleSavingPeriodChange,
  };
};
