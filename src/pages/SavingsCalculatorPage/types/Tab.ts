export const TAB = {
  PRODUCTS: 'products',
  RESULTS: 'results',
} as const;

export type TabValue = (typeof TAB)[keyof typeof TAB];

export type TabItem = {
  label: string;
  value: TabValue;
  component: React.ReactNode;
};
