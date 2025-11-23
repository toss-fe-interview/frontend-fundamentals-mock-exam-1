export const formatCurrency = (amount: number): string => `${amount.toLocaleString('ko-KR')}원`;

export const formatNumberInput = (input: string): string => {
  const numeric = input.replace(/[^\d]/g, '');
  if (numeric === '') return '';
  return Number(numeric).toLocaleString('ko-KR');
};

export const parseNumber = (value: string): number | null => {
  if (!value) return null;
  const normalized = value.replace(/,/g, '');
  const num = Number(normalized);
  return Number.isNaN(num) ? null : num;
};

export const roundToThousand = (amount: number): number => Math.round(amount / 1000) * 1000;
