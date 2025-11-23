import { Controller, ControllerRenderProps, useFormContext } from 'react-hook-form';
import { SelectBottomSheet, Spacing, TextField } from 'tosslib';
import { FormValues } from 'pages/SavingsCalculatorPage/types/Form';

export function FormSection() {
  const { control } = useFormContext<FormValues>();

  const handleTargetAmountChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<FormValues, 'targetAmount'>
  ) => {
    const raw = e.currentTarget.value.replace(/[^0-9]/g, '');
    field.onChange(raw === '' ? undefined : Number(raw));
  };

  const handleMonthlyAmountChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<FormValues, 'monthlyAmount'>
  ) => {
    const raw = e.currentTarget.value.replace(/[^0-9]/g, '');
    field.onChange(raw === '' ? undefined : Number(raw));
  };

  return (
    <>
      <Spacing size={16} />

      <Controller
        name="targetAmount"
        control={control}
        render={({ field }) => (
          <TextField
            label="목표 금액"
            placeholder="목표 금액을 입력하세요"
            suffix="원"
            value={field.value?.toLocaleString()}
            onChange={e => handleTargetAmountChange(e, field)}
          />
        )}
      />

      <Spacing size={16} />

      <Controller
        name="monthlyAmount"
        control={control}
        render={({ field }) => (
          <TextField
            label="월 납입액"
            placeholder="희망 월 납입액을 입력하세요"
            suffix="원"
            value={field.value?.toLocaleString()}
            onChange={e => handleMonthlyAmountChange(e, field)}
          />
        )}
      />

      <Spacing size={16} />

      <Controller
        name="savingTerms"
        control={control}
        render={({ field }) => (
          <SelectBottomSheet
            label="저축 기간"
            title="저축 기간을 선택해주세요"
            value={field.value}
            onChange={field.onChange}
          >
            <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
            <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
            <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
          </SelectBottomSheet>
        )}
      />

      <Spacing size={24} />
    </>
  );
}
