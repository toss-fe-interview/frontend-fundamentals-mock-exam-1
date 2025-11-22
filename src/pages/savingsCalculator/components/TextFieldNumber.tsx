import { ChangeEvent, ComponentProps } from 'react';
import { TextField } from 'tosslib';
import { commaizeNumber } from '../utils/number';

export function TextFieldCommaizedNumber({
  value: valueNumber,
  onChange: onChangeNumber,
  ...props
}: {
  value?: number;
  onChange?: (value: number) => void;
} & Omit<ComponentProps<typeof TextField>, 'value' | 'onChange'>) {
  const value = valueNumber ? commaizeNumber(valueNumber) : '';

  function onChange(e: ChangeEvent<HTMLInputElement>) {
    onChangeNumber?.(Number(e.target.value.replace(/[^0-9]/g, '')));
  }

  return <TextField {...props} value={value} onChange={onChange} />;
}
