import { http, isHttpError } from 'tosslib';

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly originalError?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// 공통 요청 래퍼 함수
async function request<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    if (isHttpError(e)) {
      throw new ApiError(e.message, (e as any).status, e);
    }
    // 네트워크 에러나 기타 예외 처리
    throw new ApiError('알 수 없는 오류가 발생했습니다.', 500, e);
  }
}

// apiClient 객체를 통해 메서드 노출
export const apiClient = {
  get: <T>(url: string) => request<T>(() => http.get<T>(url)),
};
