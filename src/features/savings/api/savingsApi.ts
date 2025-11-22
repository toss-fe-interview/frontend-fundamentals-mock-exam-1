import { http, isHttpError } from 'tosslib';
import type { SavingsProduct } from '../types/savings';

/**
 * 적금 상품 목록을 서버에서 가져옵니다.
 * @returns 적금 상품 배열
 * @throws API 호출 실패 시 에러
 */
export async function fetchSavingsProducts(): Promise<SavingsProduct[]> {
  try {
    const response = await http.get<SavingsProduct[]>('/api/savings-products');
    return response;
  } catch (error) {
    if (isHttpError(error)) {
      console.error('적금 상품 조회 실패:', error.message);
      throw new Error('적금 상품을 불러오는데 실패했습니다.');
    }
    throw error;
  }
}
