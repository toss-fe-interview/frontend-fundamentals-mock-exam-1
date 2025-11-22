import type { SavingsProduct } from '../types/savings';

export const formatCurrency = (amount: number) =>
  `${amount.toLocaleString('ko-KR')}원`;

export const formatSignedCurrency = (value: number) => {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? '-' : '';
  return `${sign}${Math.abs(rounded).toLocaleString('ko-KR')}원`;
};

export const formatProductSummary = (product: SavingsProduct) =>
  `${formatCurrency(product.minMonthlyAmount)} ~ ${formatCurrency(product.maxMonthlyAmount)} | ${product.availableTerms}개월`;