import { useMemo } from 'react'
import type { SavingsProductType } from '@/types'

export function useProductFiltering(
  products: SavingsProductType[] | undefined,
  monthlyPayment: number,
  savingPeriod: number
) {
  const filteredProducts = useMemo(() => {
    if (!products || !monthlyPayment || !savingPeriod) {
      return products ?? []
    }

    return products.filter((product) => {
      const isAmountInRange = 
        product.minMonthlyAmount <= monthlyPayment && 
        product.maxMonthlyAmount >= monthlyPayment
      
      const isPeriodMatch = product.availableTerms === savingPeriod

      return isAmountInRange && isPeriodMatch
    })
  }, [products, monthlyPayment, savingPeriod])

  const hasNoResults = filteredProducts.length === 0
  const isFiltering = Boolean(monthlyPayment && savingPeriod)

  return {
    filteredProducts,
    hasNoResults,
    isFiltering,
  }
}