/**
 * 개발환경에서만 로그 띄우는 로거 함수
 */
export const logger = (...args: unknown[]) => {
  if (import.meta.env.MODE === 'development') console.log(...args);
};
