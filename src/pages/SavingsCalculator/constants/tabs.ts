// NOTE: 탭 타입
export const TAB_TYPE = {
  PRODUCTS: 'products',
  RESULTS: 'results',
} as const;

export type TabType = (typeof TAB_TYPE)[keyof typeof TAB_TYPE];
