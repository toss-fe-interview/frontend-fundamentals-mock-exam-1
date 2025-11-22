import { useState } from 'react';
import { SavingsProduct } from '../types';

export function useProductSelection() {
  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);

  return { selectedProduct, setSelectedProduct };
}
