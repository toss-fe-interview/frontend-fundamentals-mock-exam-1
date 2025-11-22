import { useState } from 'react';
import {
  Assets,
  Border,
  colors,
  ListHeader,
  ListRow,
  NavigationBar,
  SelectBottomSheet,
  Spacing,
  Tab,
  TextField,
} from 'tosslib';
import { useSavingsCalculator } from '../hooks/useSavingsCalculator';
import { formatCurrency, formatProductSummary, formatSignedCurrency } from '../utils/format';

export function SavingsCalculatorPage() {
  const [activeTab, setActiveTab] = useState<'products' | 'results'>('products');
  const {
    isLoading,
    errorMessage,
    goalAmount,
    monthlyAmount,
    term,
    setGoalAmount,
    setMonthlyAmount,
    setTerm,
    selectedProductId,
    handleSelectProduct,
    selectedProduct,
    finalAmount,
    diffFromGoal,
    recommendedMonthly,
    recommendedProducts,
    filteredProducts,
  } = useSavingsCalculator();

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={goalAmount != null ? goalAmount.toLocaleString('ko-KR') : ''}
        onChange={event => {
          const value = event.target.value;
          const numeric = Number(value.replace(/[^0-9]/g, ''));
          setGoalAmount(Number.isNaN(numeric) ? null : numeric);
        }}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount != null ? monthlyAmount.toLocaleString('ko-KR') : ''}
        onChange={event => {
          const value = event.target.value;
          const numeric = Number(value.replace(/[^0-9]/g, ''));
          setMonthlyAmount(Number.isNaN(numeric) ? null : numeric);
        }}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={term ?? 12}
        onChange={value => {
          setTerm(value);
        }}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => setActiveTab(value as 'products' | 'results')}>
        <Tab.Item value="products" selected={activeTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={activeTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>
      {activeTab === 'products' && (
        <>
          {isLoading && (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="불러오는 중입니다." />} />
          )}

          {!isLoading && errorMessage && (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top={errorMessage} />} />
          )}

          {!isLoading && !errorMessage && filteredProducts.length === 0 && (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="표시할 상품이 없습니다." />} />
          )}

          {!isLoading &&
            !errorMessage &&
            filteredProducts.map(product => (
              <ListRow
                key={product.id}
                contents={
                  <ListRow.Texts
                    type="3RowTypeA"
                    top={product.name}
                    topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                    middle={`연 이자율: ${product.annualRate}%`}
                    middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                    bottom={formatProductSummary(product)}
                    bottomProps={{ fontSize: 13, color: colors.grey600 }}
                  />
                }
                right={
                  selectedProductId === product.id ? (
                    <Assets.Icon name="icon-check-circle-green" />
                  ) : (
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        border: `2px solid ${colors.grey300}`,
                      }}
                    />
                  )
                }
                onClick={() => {
                  handleSelectProduct(product.id);
                }}
              />
            ))}
        </>
      )}

      {activeTab === 'results' && (
        <>
          {selectedProduct == null && (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
          )}

          {selectedProduct != null && (
            <>
              <Spacing size={8} />

              <ListRow
                contents={
                  <ListRow.Texts
                    type="2RowTypeA"
                    top="예상 수익 금액"
                    topProps={{ color: colors.grey600 }}
                    bottom={finalAmount != null ? formatCurrency(finalAmount) : '-'}
                    bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
                  />
                }
              />
              <ListRow
                contents={
                  <ListRow.Texts
                    type="2RowTypeA"
                    top="목표 금액과의 차이"
                    topProps={{ color: colors.grey600 }}
                    bottom={
                      diffFromGoal != null ? formatSignedCurrency(diffFromGoal) : '-'
                    }
                    bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
                  />
                }
              />
              <ListRow
                contents={
                  <ListRow.Texts
                    type="2RowTypeA"
                    top="추천 월 납입 금액"
                    topProps={{ color: colors.grey600 }}
                    bottom={
                      recommendedMonthly != null
                        ? formatCurrency(recommendedMonthly)
                        : '-'
                    }
                    bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
                  />
                }
              />

            </>
          )}

          <Spacing size={8} />
          <Border height={16} />
          <Spacing size={8} />

          <ListHeader
            title={
              <ListHeader.TitleParagraph fontWeight="bold">
                추천 상품 목록
              </ListHeader.TitleParagraph>
            }
          />
          <Spacing size={12} />

          {recommendedProducts.map(product => (
            <ListRow
              key={product.id}
              contents={
                <ListRow.Texts
                  type="3RowTypeA"
                  top={product.name}
                  topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                  middle={`연 이자율: ${product.annualRate}%`}
                  middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                  bottom={formatProductSummary(product)}
                  bottomProps={{ fontSize: 13, color: colors.grey600 }}
                />
              }
              right={
                selectedProductId == null
                  ? undefined
                  : selectedProductId === product.id
                    ? <Assets.Icon name="icon-check-circle-green" />
                    : (
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: '50%',
                          border: `2px solid ${colors.grey300}`,
                        }}
                      />
                    )
              }
              onClick={() => {
                handleSelectProduct(product.id);
              }}
            />
          ))}
        </>
      )}
    </>
  );
}
