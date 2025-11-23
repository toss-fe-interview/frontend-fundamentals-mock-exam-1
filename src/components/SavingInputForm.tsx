// SavingInputForm.tsx
import { TextField, SelectBottomSheet, Spacing } from 'tosslib';

interface SavingInputFormProps {
  savingInputs: {
    targetAmount: number | undefined;
    setTargetAmount: (value: number | undefined) => void;
    monthlyAmount: number | undefined;
    setMonthlyAmount: (value: number | undefined) => void;
    term: number;
    setTerm: (value: number) => void;
  };
}

export function SavingInputForm({ savingInputs }: SavingInputFormProps) {
  const { targetAmount, setTargetAmount, monthlyAmount, setMonthlyAmount, term, setTerm } = savingInputs;

  // 숫자만 입력받고 콤마 자동 추가
  const handleTargetAmountChange = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    if (numericValue) {
      const num = Number.parseInt(numericValue, 10);
      setTargetAmount(num);
    } else {
      setTargetAmount(undefined);
    }
  };
  const handleMonthlyAmountChange = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    if (numericValue) {
      const num = Number.parseInt(numericValue, 10);
      setMonthlyAmount(num);
    } else {
      setMonthlyAmount(undefined);
    }
  };
  const handleTermChange = (value: number) => {
    setTerm(value);
  };

  return (
    <div>
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount === undefined ? '' : targetAmount.toLocaleString('ko-KR')}
        onChange={e => handleTargetAmountChange(e.target.value)}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount === undefined ? '' : monthlyAmount.toLocaleString('ko-KR')}
        onChange={e => handleMonthlyAmountChange(e.target.value)}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={term}
        onChange={(value: number) => handleTermChange(Number(value))}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </div>
  );
}
