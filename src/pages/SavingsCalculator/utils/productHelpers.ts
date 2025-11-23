import type { SavingsProduct } from '../types/savings';

/**
 * NOTE: ID로 상품을 찾습니다.
 * @param products - 상품 목록
 * @param productId - 찾을 상품 ID (빈 문자열이면 null 반환)
 * @returns 찾은 상품 또는 null
 */
export function findProductById(products: SavingsProduct[], productId: string): SavingsProduct | null {
  if (!productId) {
    return null;
  }

  return (
    products.find(product => {
      return product.id === productId;
    }) ?? null
  );
}
