import { useSuspenseQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { FallbackProps } from 'react-error-boundary';
import { ListRow, NavigationBar, SelectBottomSheet, Spacing, TextField } from 'tosslib';
import { TabPanel } from '../../../components/ui/TabPanel';
import { useAutoFocus } from '../../../hooks/useAutoFocus';
import { savingsProductsQueries } from '../../../queries/savingsProducts';
import { formatCurrencyValue, handleNumberInput } from '../../../utils/format';
import { DEFAULT_INPUT_VALUES, TERM_OPTIONS } from '../constants';
import { filterProducts } from '../utils';
import { CalculationResult } from './CalculationResult';
import { ProductList } from './ProductList';
import { SectionDivider } from './SectionDivider';

/**
 * 적금 계산기 UI 컴포넌트
 * Compound Pattern으로 Skeleton, Error 컴포넌트 제공
 */
export function SavingsCalculator() {
  const { data: products } = useSuspenseQuery(savingsProductsQueries.all);

  // 입력값 상태
  const [targetAmount, setTargetAmount] = useState(DEFAULT_INPUT_VALUES.targetAmount);
  const [monthlyAmount, setMonthlyAmount] = useState(DEFAULT_INPUT_VALUES.monthlyAmount);
  const [term, setTerm] = useState(DEFAULT_INPUT_VALUES.term);

  // UI 상태
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // 목표 금액 입력 필드 자동 포커스
  const targetAmountInputRef = useAutoFocus<HTMLInputElement>();

  // 파생 상태
  const filteredProducts = filterProducts(products, monthlyAmount, term);
  const selectedProduct = products.find(p => p.id === selectedProductId);

  const productSelectionProps = {
    selectedProductId,
    onSelectProduct: setSelectedProductId,
  };

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        ref={targetAmountInputRef}
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={formatCurrencyValue(targetAmount)}
        onChange={e => handleNumberInput(e.target.value, setTargetAmount)}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={formatCurrencyValue(monthlyAmount)}
        onChange={e => handleNumberInput(e.target.value, setMonthlyAmount)}
      />
      <Spacing size={16} />
      <SelectBottomSheet label="저축 기간" title="저축 기간을 선택해주세요" value={term} onChange={setTerm}>
        {TERM_OPTIONS.map(option => (
          <SelectBottomSheet.Option key={option.value} value={option.value}>
            {option.label}
          </SelectBottomSheet.Option>
        ))}
      </SelectBottomSheet>

      <Spacing size={24} />
      <SectionDivider />

      <TabPanel defaultValue="products">
        <TabPanel.Item value="products" label="적금 상품">
          <ProductList
            products={filteredProducts}
            {...productSelectionProps}
            emptyMessage="조건에 맞는 상품이 없습니다."
          />
        </TabPanel.Item>

        <TabPanel.Item value="results" label="계산 결과">
          <CalculationResult
            selectedProduct={selectedProduct}
            targetAmount={targetAmount}
            monthlyAmount={monthlyAmount}
            term={term}
            filteredProducts={filteredProducts}
            {...productSelectionProps}
          />
        </TabPanel.Item>
      </TabPanel>
    </>
  );
}

/**
 * 적금 계산기 스켈레톤 UI
 */
SavingsCalculator.Skeleton = function Skeleton() {
  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />
      <ListRow contents={<ListRow.Texts type="1RowTypeA" top="로딩 중..." />} />
    </>
  );
};

/**
 * 적금 계산기 에러 UI
 */
SavingsCalculator.Error = function Error({ error }: FallbackProps) {
  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />
      <ListRow contents={<ListRow.Texts type="1RowTypeA" top={error.message} />} />
    </>
  );
};
