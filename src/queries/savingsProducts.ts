import { http } from 'tosslib';

/**
 * 적금 상품 API 응답 타입
 */
export interface SavingsProduct {
  /** 상품 ID */
  id: string;
  /** 상품명 */
  name: string;
  /** 연 이자율 (%) */
  annualRate: number;
  /** 최소 월 납입액 (원) */
  minMonthlyAmount: number;
  /** 최대 월 납입액 (원) */
  maxMonthlyAmount: number;
  /** 저축 기간 (개월) */
  availableTerms: number;
}

/**
 * 적금 상품 Query Key Factory
 */
export const savingsProductsQueries = {
  all: {
    queryKey: ['savings-products'] as const,
    queryFn: () => http.get<SavingsProduct[]>('/api/savings-products'),
  },
};
