import { SelectBottomSheet, Spacing, TextField } from 'tosslib';
import { formatCurrency } from 'shared/utils/formatter';

interface SavingsCalculatorFormProps {
  targetAmount: string;
  monthlyAmount: string;
  term: number;
  onTargetAmountChange: (value: string) => void;
  onMonthlyAmountChange: (value: string) => void;
  onTermChange: (value: number) => void;
}

export const SavingsCalculatorForm = ({
  targetAmount,
  monthlyAmount,
  term,
  onTargetAmountChange,
  onMonthlyAmountChange,
  onTermChange,
}: SavingsCalculatorFormProps) => {
  function handleChange(value: string, onChange: (value: string) => void) {
    const numberOnly = value.replace(/[^0-9]/g, '');
    onChange(numberOnly);
  }

  return (
    <>
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount ? formatCurrency(Number(targetAmount)) : ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e.target.value, onTargetAmountChange)}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount ? formatCurrency(Number(monthlyAmount)) : ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e.target.value, onMonthlyAmountChange)}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={term}
        onChange={value => onTermChange(value)}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
};
