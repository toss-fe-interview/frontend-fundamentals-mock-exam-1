import { useState } from 'react';
import { SavingCalculatorTab } from '../types';

export function useTab() {
  const [currentTab, setCurrentTab] = useState<SavingCalculatorTab>('products');

  return { currentTab, setCurrentTab };
}
