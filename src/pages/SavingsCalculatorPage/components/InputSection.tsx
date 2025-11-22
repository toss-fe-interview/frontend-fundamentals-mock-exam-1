import { TextField, SelectBottomSheet, Spacing } from 'tosslib';
import type { SavingPeriod } from '../types';
import { SAVING_PERIOD_OPTIONS } from '../constants';

interface InputSectionProps {
  targetAmount: number;
  monthlyPayment: number;
  savingPeriod: SavingPeriod;
  onTargetAmountChange: (value: string | React.ChangeEvent<HTMLInputElement>) => void;
  onMonthlyPaymentChange: (value: string | React.ChangeEvent<HTMLInputElement>) => void;
  onSavingPeriodChange: (value: unknown) => void;
}

export const InputSection = ({
  targetAmount,
  monthlyPayment,
  savingPeriod,
  onTargetAmountChange,
  onMonthlyPaymentChange,
  onSavingPeriodChange,
}: InputSectionProps) => {
  return (
    <>
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount > 0 ? targetAmount.toLocaleString() : ''}
        onChange={onTargetAmountChange}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyPayment > 0 ? monthlyPayment.toLocaleString() : ''}
        onChange={onMonthlyPaymentChange}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={savingPeriod}
        onChange={onSavingPeriodChange}
      >
        {SAVING_PERIOD_OPTIONS.map(option => (
          <SelectBottomSheet.Option key={option.value} value={option.value}>
            {option.label}
          </SelectBottomSheet.Option>
        ))}
      </SelectBottomSheet>
    </>
  );
};
