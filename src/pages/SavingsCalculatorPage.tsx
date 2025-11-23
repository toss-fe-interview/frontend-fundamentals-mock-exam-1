import { useState } from 'react'
import {
  Border,
  NavigationBar,
  SelectBottomSheet,
  Spacing,
  Tab,
  ListHeader,
  ListRow,
  TextField,
} from 'tosslib'
import { ProductList } from '@/components/ProductList'
import { CalculationResult } from '@/components/CalculationResult'
import { ProductRecommendation } from '@/components/ProductRecommendation'
import { useSavingsProductsQuery } from '@/queries/useSavingsProductsQuery'
import { useNumericInput } from '@/hooks/useNumericInput'
import { useProductFiltering } from '@/hooks/useProductFiltering'
import { useProductSelection } from '@/hooks/useProductSelection'
import type { SavingPeriodType, TabType } from '@/types'
import { SAVING_PERIODS } from '@/constants'

export function SavingsCalculatorPage() {
  const [selectedTab, setSelectedTab] = useState<TabType>('products')
  const [savingPeriod, setSavingPeriod] = useState<SavingPeriodType>(0)
  
  const targetAmount = useNumericInput(0)
  const monthlyPayment = useNumericInput(0)

  const { data: savingsProducts, isLoading, isError } = useSavingsProductsQuery()

  const { filteredProducts, hasNoResults, isFiltering } = useProductFiltering(
    savingsProducts,
    monthlyPayment.value,
    savingPeriod
  )
  const { selectedProduct, selectProduct } = useProductSelection(filteredProducts)

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField 
        label="목표 금액" 
        placeholder="목표 금액을 입력하세요" 
        suffix="원" 
        value={targetAmount.displayValue} 
        onChange={(e) => targetAmount.handleChange(e.target.value)} 
      />
      <Spacing size={16} />
      <TextField 
        label="월 납입액" 
        placeholder="희망 월 납입액을 입력하세요" 
        suffix="원" 
        value={monthlyPayment.displayValue} 
        onChange={(e) => monthlyPayment.handleChange(e.target.value)} 
      />
      <Spacing size={16} />
      <SelectBottomSheet 
        label="저축 기간" 
        title="저축 기간을 선택해주세요" 
        value={savingPeriod} 
        onChange={setSavingPeriod}
      >
        {SAVING_PERIODS.map((period) => (
          <SelectBottomSheet.Option key={period} value={period}>
            {period}개월
          </SelectBottomSheet.Option>
        ))}
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={(value: string) => setSelectedTab(value as TabType)}>
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {selectedTab === 'products' && (
        <ProductList
          filteredProducts={filteredProducts}
          selectedProduct={selectedProduct}
          onSelectProduct={selectProduct}
          isLoading={isLoading}
          isError={isError}
          hasNoResults={hasNoResults}
          isFiltering={isFiltering}
        />
      )}
      {selectedTab === 'results' && (
        <>
          <CalculationResult 
            selectedSavingsProduct={selectedProduct}
            targetAmount={targetAmount.value} 
            monthlyPayment={monthlyPayment.value} 
            savingPeriod={savingPeriod} 
          />

          <Border height={16} />
          <Spacing size={8} />

          <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
          <Spacing size={12} />

          {targetAmount.value && monthlyPayment.value && savingPeriod ? (
            <ProductRecommendation 
              savingsProducts={savingsProducts ?? []}
              selectedSavingsProduct={selectedProduct}
              targetAmount={targetAmount.value}
              savingPeriod={savingPeriod}
            />
          ) : (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="목표 금액, 월 납입액, 저축 기간을 입력해주세요." />} />
          )}

          <Spacing size={40} />
        </>
      )}
    </>
  )
}