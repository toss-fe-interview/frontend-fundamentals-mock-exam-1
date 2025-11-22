export type TabValue = 'products' | 'results';

export type TabItem = {
  label: string;
  value: TabValue;
  component: React.ReactNode;
};
