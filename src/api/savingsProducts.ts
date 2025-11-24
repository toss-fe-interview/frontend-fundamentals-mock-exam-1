import { http, isHttpError } from 'tosslib';
import type { SavingsProduct } from '../types/domain';

/**
 * 적금 상품 목록을 가져옵니다.
 *
 * @throws {HttpError} API 호출 실패 시
 * @returns 적금 상품 목록
 */
export async function fetchSavingsProducts(): Promise<SavingsProduct[]> {
  const products = await http.get<SavingsProduct[]>('/api/savings-products');
  return products;
}

/**
 * API 오류를 사용자 친화적 메시지로 변환합니다.
 *
 * @param error - 발생한 에러
 * @returns 사용자에게 표시할 에러 메시지
 */
export function getErrorMessage(error: unknown): string {
  if (isHttpError(error)) {
    switch (error.status) {
      case 404:
        return '상품 정보를 찾을 수 없습니다.';
      case 500:
        return '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
      default:
        return '상품 정보를 불러오는데 실패했습니다.';
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return '알 수 없는 오류가 발생했습니다.';
}
