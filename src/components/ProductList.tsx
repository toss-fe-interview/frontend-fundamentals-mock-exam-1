import { Assets, colors, ListRow } from 'tosslib'
import type { SavingsProductType } from '@/types'

interface ProductListProps {
  filteredProducts: SavingsProductType[]
  selectedProduct: SavingsProductType | null
  onSelectProduct: (product: SavingsProductType) => void
  isLoading: boolean
  isError: boolean
  hasNoResults: boolean
  isFiltered: boolean
}

export function ProductList({
  filteredProducts,
  selectedProduct,
  onSelectProduct,
  isLoading,
  isError,
  hasNoResults,
  isFiltered,
}: ProductListProps) {
  if (isLoading) {
    return (
      <ListRow 
        contents={
          <ListRow.Texts 
            type="1RowTypeA" 
            top="상품 목록을 불러오는 중입니다..." 
          />
        } 
      />
    )
  }

  if (isError) {
    return (
      <ListRow 
        contents={
          <ListRow.Texts 
            type="1RowTypeA" 
            top="상품 목록을 불러오는데 실패했습니다. 다시 시도해주세요." 
          />
        } 
      />
    )
  }

  if (hasNoResults) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <ListRow 
          contents={
            <ListRow.Texts 
              type="2RowTypeA"
              top="조건에 맞는 상품이 없습니다." 
              bottom="다른 조건으로 검색해보세요."
            />
          } 
        />
      </div>
    )
  }

  return (
    <>
      {isFiltered && filteredProducts.length > 0 && (
        <ListRow 
          contents={
            <ListRow.Texts 
              type="1RowTypeA" 
              top={`총 ${filteredProducts.length}개의 상품이 있습니다.`} 
            />
          } 
        />
      )}
      {filteredProducts.map((product) => (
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
          right={selectedProduct === product ? <Assets.Icon name="icon-check-circle-green" /> : null}
          onClick={() => onSelectProduct(product)}
        />
      ))}
    </>
  )
}

