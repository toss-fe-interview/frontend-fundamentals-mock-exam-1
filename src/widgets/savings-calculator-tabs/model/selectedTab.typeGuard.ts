import { Tab } from './selectedTab.types';

export const isSelectedTab = (value: unknown): value is Tab => {
  return typeof value === 'string' && (value === 'products' || value === 'results');
};
