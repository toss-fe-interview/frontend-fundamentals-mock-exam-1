import { useState } from 'react';
import { useProductsWithFilter, useSavingsCalculator } from 'state/product/product.hooks';
import { SavingsProduct } from 'state/product/product.types';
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
import { formatNumber } from 'utils/formatNumber';

export function SavingsCalculatorPage() {
  const {
    products,
    inputs: { targetAmount, monthlyAmount, savingsPeriod },
  } = useProductsWithFilter();

  const [activeTab, setActiveTab] = useState<'products' | 'results'>('products');

  const { selectedProductId, setSelectedProductId, selectedProduct, calculationResults, recommendedProducts } =
    useSavingsCalculator({
      products,
      targetAmount: targetAmount.value,
      monthlyAmount: monthlyAmount.value,
      savingsPeriod: savingsPeriod.value,
    });

  console.log(savingsPeriod.value);

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount.value}
        onChange={targetAmount.onChange}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount.value}
        onChange={monthlyAmount.onChange}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title={'저축 기간을 선택해주세요'}
        value={savingsPeriod.value || undefined}
        onChange={value => savingsPeriod.setValue(String(value))}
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
          {products.length === 0 ? (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="조건에 맞는 상품이 없습니다." />} />
          ) : (
            products.map(product => (
              <ProductItem
                key={product.id}
                product={product}
                isSelected={selectedProductId === product.id}
                onClick={() => setSelectedProductId(product.id)}
              />
            ))
          )}
        </>
      )}

      {activeTab === 'results' && (
        <>
          {!selectedProduct ? (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
          ) : (
            <>
              <Spacing size={8} />

              <ListRow
                contents={
                  <ListRow.Texts
                    type="2RowTypeA"
                    top="예상 수익 금액"
                    topProps={{ color: colors.grey600 }}
                    bottom={`${formatNumber(calculationResults?.expectedAmount || 0)}원`}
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
                    bottom={`${formatNumber(calculationResults?.difference || 0)}원`}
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
                    bottom={`${formatNumber(calculationResults?.recommendedMonthly || 0)}원`}
                    bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
                  />
                }
              />

              <Spacing size={8} />
              <Border height={16} />
              <Spacing size={8} />
            </>
          )}
          <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
          <Spacing size={12} />

          {recommendedProducts.length === 0 ? (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="조건에 맞는 상품이 없습니다." />} />
          ) : (
            recommendedProducts.map(product => (
              <ProductItem
                key={product.id}
                product={product}
                isSelected={selectedProductId === product.id}
                onClick={() => setSelectedProductId(product.id)}
              />
            ))
          )}

          <Spacing size={40} />
        </>
      )}
    </>
  );
}

interface ProductItemProps {
  product: SavingsProduct;
  isSelected: boolean;
  onClick: () => void;
}

function ProductItem({ product, isSelected, onClick }: ProductItemProps) {
  return (
    <ListRow
      contents={
        <ListRow.Texts
          type="3RowTypeA"
          top={product.name}
          topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
          middle={`연 이자율: ${product.annualRate}%`}
          middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
          bottom={`${formatNumber(product.minMonthlyAmount)}원 ~ ${formatNumber(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`}
          bottomProps={{ fontSize: 13, color: colors.grey600 }}
        />
      }
      right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
      onClick={onClick}
    />
  );
}
