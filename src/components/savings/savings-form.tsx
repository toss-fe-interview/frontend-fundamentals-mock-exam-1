import { SelectBottomSheet, Spacing, TextField } from 'tosslib';
import { useAtom } from 'jotai';
import { savingsFormAtom } from 'store/client/savings/savings-form-atom';
import { formatAmount } from 'utils/utils';

export function SavingsForm() {
  const [form, setForm] = useAtom(savingsFormAtom);

  console.log(form);
  return (
    <>
      <Spacing size={16} />
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={typeof form.goalAmount === 'number' ? formatAmount(form.goalAmount) : ''}
        onChange={e => {
          const { value } = e.target;
          const parsedValue = parseInt(value.replace(/,/g, ''), 10);
          const newAmount = Number.isNaN(parsedValue) ? undefined : parsedValue;

          setForm(prev => ({ ...prev, goalAmount: newAmount }));
        }}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={typeof form.monthlyAmount === 'number' ? formatAmount(form.monthlyAmount) : ''}
        onChange={e => {
          const { value } = e.target;
          const parsedValue = parseInt(value.replace(/,/g, ''), 10);
          const newAmount = Number.isNaN(parsedValue) ? undefined : parsedValue;

          setForm(prev => ({ ...prev, monthlyAmount: newAmount }));
        }}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={form.term}
        onChange={value => {
          setForm(prev => ({ ...prev, term: value as 6 | 12 | 24 }));
        }}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
}
