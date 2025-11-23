import type { SavingsProduct, ApiError } from './types';

/**
 * API 기본 URL
 */
const API_BASE_URL = '/api';

/**
 * 적금 상품 목록 조회
 * @returns 적금 상품 배열
 * @throws {ApiError} API 호출 실패 시
 */
export async function fetchSavingsProducts(): Promise<SavingsProduct[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/savings-products`);

    if (!response.ok) {
      throw {
        message: `HTTP Error: ${response.status} ${response.statusText}`,
        status: response.status,
      } as ApiError;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error && typeof error === 'object' && 'status' in error) {
      throw error;
    }

    throw {
      message: error instanceof Error ? error.message : 'Unknown error occurred',
    } as ApiError;
  }
}

/**
 * 특정 상품 조회
 * @param id - 상품 ID
 * @returns 적금 상품
 */
export async function fetchSavingsProductById(id: string): Promise<SavingsProduct> {
  const products = await fetchSavingsProducts();
  const product = products.find(p => p.id === id);

  if (!product) {
    throw {
      message: `Product not found: ${id}`,
      status: 404,
    } as ApiError;
  }

  return product;
}
