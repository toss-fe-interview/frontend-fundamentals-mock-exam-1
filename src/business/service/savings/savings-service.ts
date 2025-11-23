import type { SavingsProductResponse } from 'store/server/savings/savings-type';
import type { SavingsForm } from 'store/client/savings/savings-form-atom';

export const filterCondition = (product: SavingsProductResponse, form: SavingsForm) => {
  return (
    form.goalAmount >= form.monthlyAmount &&
    product.minMonthlyAmount < form.monthlyAmount &&
    product.maxMonthlyAmount > form.monthlyAmount &&
    product.availableTerms === form.term
  );
};

export const calculateExpectedProfit = (product: SavingsProductResponse, form: SavingsForm) => {
  return form.monthlyAmount * form.term! * (1 + product.annualRate * 0.5);
};

export const calculateDifference = (product: SavingsProductResponse, form: SavingsForm) => {
  return form.goalAmount - calculateExpectedProfit(product, form);
};

export const calculateRecommendedMonthlyAmount = (product: SavingsProductResponse, form: SavingsForm) => {
  const amount = form.goalAmount / (form.term! * (1 + product.annualRate * 0.5));

  // 1,000원 단위로 반올림
  return Math.round(amount / 1000) * 1000;
};
