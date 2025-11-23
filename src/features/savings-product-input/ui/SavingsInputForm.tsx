import { useAtom } from 'jotai';
import { SelectBottomSheet, Spacing, TextField } from 'tosslib';
import { availableTermsAtom, goalAmountAtom, monthlyAmountAtom } from '../model/savingsInput.atoms';
import { ChangeEvent } from 'react';
import { AvailableTerms } from '../model/savingsInput.types';

export default function SavingsInputForm() {
  const [goalAmount, setGoalAmount] = useAtom(goalAmountAtom);
  const [monthlyAmount, setMonthlyAmount] = useAtom(monthlyAmountAtom);
  const [availableTerms, setAvailableTerms] = useAtom(availableTermsAtom);

  const handleGoalAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const newGoalAmountChange = event.target.value;

    setGoalAmount(newGoalAmountChange);
  };

  const handleMonthlyAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const newMonthlyAmount = event.target.value;

    setMonthlyAmount(newMonthlyAmount);
  };

  const handleAvailableTermsChange = (newAvailableTerms: AvailableTerms) => {
    setAvailableTerms(newAvailableTerms);
  };

  return (
    <>
      {/** 목표 금액 */}
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={goalAmount}
        onChange={handleGoalAmountChange}
      />

      <Spacing size={16} />

      {/** 월 납입액 */}
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount}
        onChange={handleMonthlyAmountChange}
      />

      <Spacing size={16} />

      {/** 저축 기간 */}
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={availableTerms}
        onChange={handleAvailableTermsChange}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
}
