import { ChangeEvent, useState } from 'react';

export const useInput = (initialValue = '', transformer?: (value: string) => string) => {
  const [value, setValue] = useState(initialValue);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(transformer ? transformer(newValue) : newValue);
  };

  const reset = () => {
    setValue(initialValue);
  };

  return {
    value,
    onChange,
    setValue,
    reset,
  };
};
