import { SelectBottomSheet, Spacing, TextField } from 'tosslib';
import useSavingStore from '../store/savingStore';

export function InputSection() {
  const { setMonthlyPayment, setTargetAmount, term, setTerm, targetAmount, monthlyPayment } = useSavingStore();

  const handleMonthlyPaymentChange = (value: string) => {
    const numericValue = Number(value);
    if (!isNaN(numericValue)) {
      setMonthlyPayment(numericValue);
    }
  };

  const handleTargetAmountChange = (value: string) => {
    const numericValue = Number(value);
    if (!isNaN(numericValue)) {
      setTargetAmount(numericValue);
    }
  };

  return (
    <>
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount.toString()}
        onChange={e => handleTargetAmountChange(e.target.value)}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyPayment.toString()}
        onChange={e => handleMonthlyPaymentChange(e.target.value)}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={term}
        onChange={value => setTerm(value)}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
}
