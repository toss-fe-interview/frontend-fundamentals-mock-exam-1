// ============================================
// 애플리케이션 설정 상수
// ============================================

/**
 * 저축 기간 옵션 값 (개월)
 */
export const TERM_VALUES = [6, 12, 24] as const;

/**
 * 기본 입력값
 */
export const DEFAULT_INPUT_VALUES = {
  targetAmount: 0,
  monthlyAmount: 0,
  term: 12,
};

/**
 * 이자 계산 상수
 * 단리 이자 계산 시 사용되는 계수 (평균 예치 기간 가중치)
 */
export const INTEREST_RATE_MULTIPLIER = 0.5;

/**
 * 추천 상품 개수
 */
export const RECOMMENDED_PRODUCTS_COUNT = 2;
