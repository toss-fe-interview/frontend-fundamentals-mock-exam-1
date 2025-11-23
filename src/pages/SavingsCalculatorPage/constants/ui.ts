import { DefaultLabel } from 'types/defaultLabel';
import { TERM_VALUES } from './config';

// ============================================
// UI 관련 상수 (레이블, 메시지, 옵션)
// ============================================

/**
 * 페이지 제목
 */
export const PAGE_TITLE = '적금 계산기';

/**
 * 통화 단위
 */
export const CURRENCY_UNIT = '원';

/**
 * 저축 기간 선택 옵션
 * config.TERM_VALUES를 기반으로 자동 생성
 */
export const TERM_OPTIONS: DefaultLabel[] = TERM_VALUES.map(value => ({
  value,
  label: `${value}개월`,
}));

/**
 * 입력 필드 레이블
 */
export const INPUT_LABELS = {
  targetAmount: {
    label: '목표 금액',
    placeholder: '목표 금액을 입력하세요',
  },
  monthlyAmount: {
    label: '월 납입액',
    placeholder: '희망 월 납입액을 입력하세요',
  },
  term: {
    label: '저축 기간',
    title: '저축 기간을 선택해주세요',
  },
} as const;

/**
 * 탭 레이블
 */
export const TAB_LABELS = {
  products: '적금 상품',
  results: '계산 결과',
} as const;

/**
 * 계산 결과 레이블
 */
export const CALCULATION_LABELS = {
  expectedAmount: '예상 수익 금액',
  difference: '목표 금액과의 차이',
  recommendedAmount: '추천 월 납입 금액',
  recommendedProducts: '추천 상품 목록',
} as const;

/**
 * 상품 정보 표시 레이블
 */
export const PRODUCT_LABELS = {
  annualRate: '연 이자율',
  term: '개월',
} as const;

/**
 * 사용자 메시지
 */
export const MESSAGES = {
  noProducts: '조건에 맞는 상품이 없습니다.',
  noRecommendations: '추천 상품이 없습니다.',
  selectProduct: '상품을 선택해주세요.',
  loading: '로딩 중...',
} as const;

/**
 * 에러 메시지
 */
export const ERROR_MESSAGES = {
  fetchFailed: (status: number) => `상품 목록 로딩 실패: ${status}`,
  unknown: '알 수 없는 오류가 발생했습니다.',
} as const;
