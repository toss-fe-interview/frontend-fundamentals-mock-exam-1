import { http, isHttpError } from 'tosslib';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

async function request<TResponse>(method: HttpMethod, endpoint: string, requestData?: unknown): Promise<TResponse> {
  try {
    // tosslib의 http는 json 필드에 객체를 전달하면 자동으로 stringify 처리
    const options = requestData
      ? {
          json: requestData,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      : undefined;

    return await http[method.toLowerCase() as keyof typeof http](endpoint, options);
  } catch (e) {
    if (isHttpError(e)) {
      console.error(`[${method}] ${endpoint} failed:`, e.message);
      throw new Error(e.message);
    }
    throw e;
  }
}

export const apiClient = {
  get: <TResponse>(endpoint: string) => request<TResponse>('GET', endpoint),
  post: <TResponse>(endpoint: string, data?: unknown) => request<TResponse>('POST', endpoint, data),
  put: <TResponse>(endpoint: string, data?: unknown) => request<TResponse>('PUT', endpoint, data),
  patch: <TResponse>(endpoint: string, data?: unknown) => request<TResponse>('PATCH', endpoint, data),
  delete: <TResponse>(endpoint: string) => request<TResponse>('DELETE', endpoint),
};
