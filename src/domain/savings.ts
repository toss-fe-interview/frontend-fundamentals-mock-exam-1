import type { SavingsProductResponse } from '../api/saving';
import { roundToThousand } from '../utils/number';

export interface SavingsProduct {
  id: string;
  name: string;
  interestRate: number;
  minDeposit: number;
  maxDeposit: number;
  termMonths: number;
}

export function mapSavingsProduct(dto: SavingsProductResponse): SavingsProduct {
  return {
    id: dto.id,
    name: dto.name,
    interestRate: dto.annualRate,
    minDeposit: dto.minMonthlyAmount,
    maxDeposit: dto.maxMonthlyAmount,
    termMonths: dto.availableTerms,
  };
}

export function mapSavingsProducts(dtos: SavingsProductResponse[]): SavingsProduct[] {
  return dtos.map(mapSavingsProduct);
}

export interface SavingsCalculationParams {
  product: SavingsProduct;
  targetAmount: number;
  monthlyAmount: number;
  termMonths: number;
}

export interface SavingsCalculationResult {
  expectedAmount: number;
  diffAmount: number;
  recommendedMonthly: number;
}

export function calculateSavings(params: SavingsCalculationParams): SavingsCalculationResult {
  const { product, targetAmount, monthlyAmount, termMonths } = params;

  const annualRate = product.interestRate / 100;
  const factor = 1 + annualRate * 0.5;

  const expectedAmountRaw = monthlyAmount * termMonths * factor;
  const expectedAmount = roundToThousand(expectedAmountRaw);

  const diffRaw = targetAmount - expectedAmount;
  const diffAmount = roundToThousand(diffRaw);

  const recommendedMonthlyRaw = targetAmount / (termMonths * factor);
  const recommendedMonthly = roundToThousand(recommendedMonthlyRaw);

  return {
    expectedAmount,
    diffAmount,
    recommendedMonthly,
  };
}
