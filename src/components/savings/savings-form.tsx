import { SelectBottomSheet, Spacing, TextField } from 'tosslib';
import { useAtom } from 'jotai';
import { savingsFormAtom } from 'store/client/savings/savings-form-atom';
import { formatAmount, parseAmount } from 'utils/utils';
import { useForm, Controller } from 'react-hook-form';
import { useCallback } from 'react';
import { debounce } from 'es-toolkit';

export function SavingsForm() {
  const [form, setForm] = useAtom(savingsFormAtom);
  const { register, control, watch, setValue, getValues } = useForm<{
    goalAmount: string;
    monthlyAmount: string;
    term?: 6 | 12 | 24;
  }>({
    defaultValues: {
      goalAmount: form.goalAmount ? String(form.goalAmount) : '',
      monthlyAmount: form.monthlyAmount ? String(form.monthlyAmount) : '',
      term: form.term,
    },
  });

  const debouncedSetForm = useCallback(
    debounce(() => {
      const values = getValues();
      setForm({
        goalAmount: parseAmount(values.goalAmount) ?? 0,
        monthlyAmount: parseAmount(values.monthlyAmount) ?? 0,
        term: values.term,
      });
    }, 700),
    [setForm, getValues]
  );

  const watchedValues = watch();

  return (
    <>
      <Spacing size={16} />
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        {...register('goalAmount')}
        value={formatAmount(parseAmount(watchedValues.goalAmount) ?? 0)}
        onChange={e => {
          setValue('goalAmount', e.target.value.replace(/[^0-9]/g, ''));
          debouncedSetForm();
        }}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        {...register('monthlyAmount')}
        value={formatAmount(parseAmount(watchedValues.monthlyAmount) ?? 0)}
        onChange={e => {
          setValue('monthlyAmount', e.target.value.replace(/[^0-9]/g, ''));
          debouncedSetForm();
        }}
      />
      <Spacing size={16} />
      <Controller
        name="term"
        control={control}
        render={({ field }) => (
          <SelectBottomSheet
            label="저축 기간"
            title="저축 기간을 선택해주세요"
            value={field.value}
            onChange={value => {
              field.onChange(value);
              debouncedSetForm();
            }}
          >
            <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
            <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
            <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
          </SelectBottomSheet>
        )}
      />
    </>
  );
}
