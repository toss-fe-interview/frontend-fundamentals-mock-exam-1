import { useState } from 'react'

export function useNumericInput(initialValue: number = 0) {
  const [value, setValue] = useState(initialValue)

  const displayValue = value ? value.toLocaleString() : ''

  const handleChange = (inputValue: string) => {
    const numericOnly = inputValue.replace(/[^0-9]/g, '')
    setValue(Number(numericOnly))
  }

  return {
    value,
    displayValue,
    handleChange,
    setValue,
  }
}

