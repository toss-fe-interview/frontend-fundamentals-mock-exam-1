import { describe, it, expect } from 'vitest';
import { calculateResult } from './calculateResult';
import type { SavingsProduct, UserInput } from '../types';

describe('calculateResult', () => {
  it('예시 값으로 계산 결과가 일치해야 한다', () => {
    const userInput: UserInput = {
      targetAmount: 10_000_000,
      monthlyAmount: 300_000,
      termMonths: 12,
    };
    const product: SavingsProduct = {
      id: 'p1',
      name: 'A 적금',
      annualRate: 3.2,
      minMonthlyAmount: 10_000,
      maxMonthlyAmount: 500_000,
      availableTerms: 12,
    };

    const result = calculateResult(userInput, product);
    expect(result).not.toBeNull();
    expect(result?.finalAmount).toBe(3_657_600);
    expect(result?.diffFromTarget).toBe(6_342_400);
    expect(result?.recommendedMonthlyAmount).toBe(821_000);
  });
});
