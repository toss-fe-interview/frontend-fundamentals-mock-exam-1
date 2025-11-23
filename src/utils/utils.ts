export const formatAmount = (amount: number) => {
  return new Intl.NumberFormat('ko-KR').format(amount);
};

export const parseAmount = (value: string) => {
  const parsedValue = parseInt(value.replace(/,/g, ''), 10);
  return Number.isNaN(parsedValue) ? undefined : parsedValue;
};
