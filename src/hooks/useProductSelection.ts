import { useState, useCallback, useEffect } from 'react'
import type { SavingsProductType } from '@/types'

export function useProductSelection(filteredProducts: SavingsProductType[]) {
  const [selectedProduct, setSelectedProduct] = useState<SavingsProductType | null>(null)

  const selectProduct = useCallback((product: SavingsProductType) => {
    setSelectedProduct((current) => {
      if (current === product) {
        return null 
      }
      return product
    })
  }, [])

  useEffect(() => {
    if (selectedProduct) {
      const isStillAvailable = filteredProducts.some(
        (product) => product.id === selectedProduct.id
      )
      
      if (!isStillAvailable) {
        setSelectedProduct(null)
      }
    }
  }, [filteredProducts, selectedProduct])

  return {
    selectedProduct,
    selectProduct,
  }
}