import { describe, it, expect } from 'vitest';
import { filterProducts } from './filterProducts';
import type { SavingsProduct, UserInput } from '../types';

const products: SavingsProduct[] = [
  {
    id: 'p1',
    name: 'A 적금',
    annualRate: 3.0,
    minMonthlyAmount: 10_000,
    maxMonthlyAmount: 500_000,
    availableTerms: 12,
  },
  {
    id: 'p2',
    name: 'B 적금',
    annualRate: 3.5,
    minMonthlyAmount: 200_000,
    maxMonthlyAmount: 800_000,
    availableTerms: 12,
  },
  {
    id: 'p3',
    name: 'C 적금',
    annualRate: 2.8,
    minMonthlyAmount: 50_000,
    maxMonthlyAmount: 1_000_000,
    availableTerms: 24,
  },
];

describe('filterProducts', () => {
  it('필터 활성: 월 300,000 / 12개월 → 조건 만족 상품만 반환', () => {
    const userInput: UserInput = {
      targetAmount: 10_000_000,
      monthlyAmount: 300_000,
      termMonths: 12,
    };
    const result = filterProducts(products, userInput);
    expect(result.map(p => p.id)).toEqual(['p1', 'p2']);
  });

  it('필터 미설정: 전체 상품 반환', () => {
    const userInput: UserInput = {
      targetAmount: null,
      monthlyAmount: null,
      termMonths: null,
    };
    const result = filterProducts(products, userInput);
    expect(result).toEqual(products);
  });

  it('기간 불일치로 인해 빈 배열 반환 (월은 유효하지만 기간이 모두 불일치)', () => {
    const userInput: UserInput = {
      targetAmount: 10_000_000,
      monthlyAmount: 300_000,
      termMonths: 6, // 어떤 상품도 6개월을 지원하지 않음
    };
    const result = filterProducts(products, userInput);
    expect(result).toEqual([]);
  });
});
