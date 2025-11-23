import { useMemo } from "react"
import { Assets, ListRow, colors } from "tosslib"
import type { SavingPeriodType, SavingsProductType } from "@/types"
import { ANNUAL_RATE_MULTIPLIER, MAX_RECOMMENDED_PRODUCTS, ROUNDING_UNIT } from "@/constants"

interface ProductRecommendationPropsType {
  savingsProducts: SavingsProductType[]
  selectedSavingsProduct: SavingsProductType | null
  targetAmount: number
  savingPeriod: SavingPeriodType
}

export function ProductRecommendation({ 
  savingsProducts, 
  selectedSavingsProduct, 
  targetAmount,
  savingPeriod 
}: ProductRecommendationPropsType) {
  const recommendedMonthlyPayment = useMemo(() => {
    if (!selectedSavingsProduct || !targetAmount || !savingPeriod) return 0
    const annualRate = selectedSavingsProduct.annualRate
    return Math.round(
      targetAmount / (savingPeriod * (1 + annualRate * ANNUAL_RATE_MULTIPLIER)) / ROUNDING_UNIT
    ) * ROUNDING_UNIT
  }, [selectedSavingsProduct, targetAmount, savingPeriod])
  const recommendedProducts = useMemo(() => {
    if (!savingsProducts || !recommendedMonthlyPayment || !savingPeriod) {
      return []
    }

    const filtered = savingsProducts.filter((product) => {
      const isAmountInRange = 
        product.minMonthlyAmount <= recommendedMonthlyPayment && 
        product.maxMonthlyAmount >= recommendedMonthlyPayment
      
      const isPeriodMatch = product.availableTerms === savingPeriod

      return isAmountInRange && isPeriodMatch
    })

    const sorted = [...filtered].sort((a, b) => b.annualRate - a.annualRate)

    return sorted.slice(0, MAX_RECOMMENDED_PRODUCTS)
  }, [savingsProducts, recommendedMonthlyPayment, savingPeriod])

  if (!recommendedProducts?.length) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="추천 상품이 없습니다." />} />
  }

  return (
    <>
      {recommendedProducts.map((product) => (
        <ListRow
          key={product.id}
          contents={
            <ListRow.Texts
              type="3RowTypeA"
              top={product.name}
              topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
              middle={`연 이자율: ${product.annualRate}%`}
              middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
              bottom={`${product.minMonthlyAmount.toLocaleString()}원 ~ ${product.maxMonthlyAmount.toLocaleString()}원 | ${product.availableTerms}개월`}
              bottomProps={{ fontSize: 13, color: colors.grey600 }}
            />
          }
          right={selectedSavingsProduct === product ? <Assets.Icon name="icon-check-circle-green" /> : null}
        />
        )
      )}
    </>
  )
}