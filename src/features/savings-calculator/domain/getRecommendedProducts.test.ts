import { describe, it, expect } from 'vitest';
import { getRecommendedProducts } from './getRecommendedProducts';
import type { SavingsProduct } from '../types';

describe('getRecommendedProducts', () => {
  it('이자율 상위 2개가 순서대로 반환된다', () => {
    const filtered: SavingsProduct[] = [
      { id: 'p1', name: 'A 적금', annualRate: 3.0, minMonthlyAmount: 0, maxMonthlyAmount: 0, availableTerms: 0 },
      { id: 'p2', name: 'B 적금', annualRate: 3.5, minMonthlyAmount: 0, maxMonthlyAmount: 0, availableTerms: 0 },
      { id: 'p3', name: 'C 적금', annualRate: 2.8, minMonthlyAmount: 0, maxMonthlyAmount: 0, availableTerms: 0 },
    ];
    const result = getRecommendedProducts(filtered);
    expect(result.map((p: SavingsProduct) => p.id)).toEqual(['p2', 'p1']);
  });
});
