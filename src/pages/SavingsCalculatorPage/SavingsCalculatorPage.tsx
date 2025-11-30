import { useState } from 'react';
import { NavigationBar, SelectBottomSheet, Spacing, TextField } from 'tosslib';
import { TabPanel } from '../../components/ui/TabPanel';
import { useAutoFocus } from '../../hooks/useAutoFocus';
import { formatCurrencyValue, handleNumberInput } from '../../utils/format';
import { CalculationResult, PageStatus, ProductList, SectionDivider } from './components';
import { DEFAULT_INPUT_VALUES, TERM_OPTIONS } from './constants';
import { useSavingsProducts } from './hooks';
import { filterProducts } from './utils';

export function SavingsCalculatorPage() {
  // 상품 목록 조회
  const { products, isLoading, error } = useSavingsProducts();

  // 입력값 상태
  const [targetAmount, setTargetAmount] = useState(DEFAULT_INPUT_VALUES.targetAmount);
  const [monthlyAmount, setMonthlyAmount] = useState(DEFAULT_INPUT_VALUES.monthlyAmount);
  const [term, setTerm] = useState(DEFAULT_INPUT_VALUES.term);

  // UI 상태
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // 목표 금액 입력 필드 자동 포커스
  const targetAmountInputRef = useAutoFocus<HTMLInputElement>(!isLoading && !error);

  // 파생 상태 (간단한 연산이므로 memo없이 관리)
  const filteredProducts = filterProducts(products, monthlyAmount, term);
  const selectedProduct = products.find(p => p.id === selectedProductId);

  const productSelectionProps = {
    selectedProductId,
    onSelectProduct: setSelectedProductId,
  };

  if (isLoading || error) {
    return <PageStatus isLoading={isLoading} error={error} />;
  }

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
