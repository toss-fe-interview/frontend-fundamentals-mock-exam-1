import { useState } from 'react';
import { NavigationBar, SelectBottomSheet, Spacing, TextField } from 'tosslib';
import { TabPanel } from '../../components/ui/TabPanel';
import { useAutoFocus } from '../../hooks/useAutoFocus';
import { formatCurrencyValue, handleNumberInput } from '../../utils/format';
import { CalculationResult, PageStatus, ProductList, SectionDivider } from './components';
import {
  CURRENCY_UNIT,
  DEFAULT_INPUT_VALUES,
  INPUT_LABELS,
  MESSAGES,
  PAGE_TITLE,
  TAB_LABELS,
  TERM_OPTIONS,
} from './constants';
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
      <NavigationBar title={PAGE_TITLE} />

      <Spacing size={16} />

      <TextField
        ref={targetAmountInputRef}
        label={INPUT_LABELS.targetAmount.label}
        placeholder={INPUT_LABELS.targetAmount.placeholder}
        suffix={CURRENCY_UNIT}
        value={formatCurrencyValue(targetAmount)}
        onChange={e => handleNumberInput(e.target.value, setTargetAmount)}
      />
      <Spacing size={16} />
      <TextField
        label={INPUT_LABELS.monthlyAmount.label}
        placeholder={INPUT_LABELS.monthlyAmount.placeholder}
        suffix={CURRENCY_UNIT}
        value={formatCurrencyValue(monthlyAmount)}
        onChange={e => handleNumberInput(e.target.value, setMonthlyAmount)}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label={INPUT_LABELS.term.label}
        title={INPUT_LABELS.term.title}
        value={term}
        onChange={setTerm}
      >
        {TERM_OPTIONS.map(option => (
          <SelectBottomSheet.Option key={option.value} value={option.value}>
            {option.label}
          </SelectBottomSheet.Option>
        ))}
      </SelectBottomSheet>

      <Spacing size={24} />
      <SectionDivider />

      <TabPanel defaultValue="products">
        <TabPanel.Item value="products" label={TAB_LABELS.products}>
          <ProductList products={filteredProducts} {...productSelectionProps} emptyMessage={MESSAGES.noProducts} />
        </TabPanel.Item>

        <TabPanel.Item value="results" label={TAB_LABELS.results}>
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
