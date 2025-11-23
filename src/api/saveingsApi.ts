import { http, isHttpError } from 'tosslib';
import type { SavingsProduct } from '../types/savings';

/**
 * 적금 상품 목록 조회
 * @returns 적금 상품 목록
 * @throws HTTP 에러 발생 시 에러를 throw
 */
export async function fetchSavingsProducts(): Promise<SavingsProduct[]> {
  try {
    const response = await http.get<SavingsProduct[]>('/api/savings-products');
    return response;
  } catch (error) {
    if (isHttpError(error)) {
      throw new Error(`적금 상품 목록을 불러오는데 실패했습니다: ${error.message}`);
    }
    throw error;
  }
}
