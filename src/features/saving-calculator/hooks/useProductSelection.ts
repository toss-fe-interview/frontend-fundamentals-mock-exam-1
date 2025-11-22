import { useState } from 'react';
import type { SavingsProduct } from '../types';

function useProductSelection() {
  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);

  return { selectedProduct, setSelectedProduct };
}

export default useProductSelection;
