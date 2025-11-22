import { useState } from 'react';
import { SavingCalculatorTab } from '../types';

export function useTab() {
  const [tabValue, setTabValue] = useState<SavingCalculatorTab>('products');

  return { tabValue, setTabValue };
}
