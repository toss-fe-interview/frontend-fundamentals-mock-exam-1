import type { SavingsProduct } from '../types/savings';
import { formatNumber } from './numberFormat';

/**
 * NOTE: 상품 정보를 ListRow에 표시할 수 있는 형식으로 포맷팅합니다.
 * @param product - 상품 정보
 * @returns 포맷팅된 상품 정보 객체
 */
export function formatProductInfo(product: SavingsProduct) {
  return {
    top: product.name,
    middle: `연 이자율: ${product.annualRate}%`,
    bottom: `${formatNumber(product.minMonthlyAmount)}원 ~ ${formatNumber(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`,
  };
}
