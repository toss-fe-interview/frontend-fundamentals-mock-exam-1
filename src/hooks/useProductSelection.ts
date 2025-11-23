import { useState, useCallback } from 'react'
import type { SavingsProductType } from '@/types'

export function useProductSelection() {
  const [selectedProduct, setSelectedProduct] = useState<SavingsProductType | null>(null)

  const selectProduct = useCallback((product: SavingsProductType) => {
    setSelectedProduct((current) => {
      if (current === product) {
        return null 
      }
      return product
    })
  }, [])

  return {
    selectedProduct,
    selectProduct,
  }
}