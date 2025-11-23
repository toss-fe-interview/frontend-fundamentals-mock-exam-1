/** @jsxImportSource @emotion/react */
import { colors, Spacing, ListRow } from "tosslib"
import { useMemo } from "react"
import type { SavingsProductType } from "@/types"
import { ANNUAL_RATE_MULTIPLIER, ROUNDING_UNIT } from "@/constants"

interface CalculationResultPropsType {
  selectedSavingsProduct: SavingsProductType | null
  targetAmount: number
  monthlyPayment: number
  savingPeriod: number
}

export function CalculationResult({ 
  selectedSavingsProduct, 
  targetAmount, 
  monthlyPayment, 
  savingPeriod 
}: CalculationResultPropsType) {
  if (!selectedSavingsProduct) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
  }

  const annualRate = useMemo(() => selectedSavingsProduct?.annualRate ?? 0, [selectedSavingsProduct])
  const expectedProfit = useMemo(() => monthlyPayment * savingPeriod * (1 + annualRate * ANNUAL_RATE_MULTIPLIER), [monthlyPayment, savingPeriod, annualRate])
  const targetDiff = useMemo(() => targetAmount - expectedProfit, [targetAmount, expectedProfit])
  const recommendedMonthlyPayment = useMemo(() => {
    if (!monthlyPayment) return 0
    return Math.round(targetAmount / (savingPeriod * (1 + annualRate * ANNUAL_RATE_MULTIPLIER)) / ROUNDING_UNIT) * ROUNDING_UNIT
  }, [targetAmount, savingPeriod, annualRate])

  const inputList = useMemo(() => {
    return [
      {
        label: '예상 수익 금액',
        bottom: `${expectedProfit ? `${expectedProfit.toLocaleString()}원` : '-'}`,
      },
      {
        label: '목표 금액과의 차이',
        bottom: `${targetDiff ? `${targetDiff.toLocaleString()}원` : '-'}`,
      },
      {
        label: '추천 월 납입 금액',
        bottom: `${recommendedMonthlyPayment ? `${recommendedMonthlyPayment.toLocaleString()}원` : '-'}`,
      },
    ]
  }, [expectedProfit, targetDiff, recommendedMonthlyPayment])

  return (
    <>
      <Spacing size={8} />

      {inputList.map((item) => (
        <ListRow
          key={item.label}
          contents={
            <ListRow.Texts
              type="2RowTypeA"
              top={item.label}
              topProps={{ color: colors.grey600 }}
              bottom={item.bottom}
              bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
            />
          }
        />
      ))}

      <Spacing size={8} />
    </>
  )
}