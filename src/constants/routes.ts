/**
 * 애플리케이션 라우트 경로 상수
 */
export const ROUTES = {
  ROOT: '/',
  PRODUCTS: '/products',
  RESULTS: '/results',
} as const;

/**
 * 탭 타입
 */
export type TabType = 'products' | 'results';
