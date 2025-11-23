import { Border, ListRow, NavigationBar, SelectBottomSheet, Spacing, Tab, TextField } from 'tosslib';
import { useSavingsProducts } from '../hooks/useSavingsProducts';
import { CalculationResult } from '../components/savings/CalculationResult';
import { formatNumberInput, parseNumber } from '../utils/number';
import { SavingsProductList } from '../components/savings/SavingsProductList';
import { useState } from 'react';

export function SavingsCalculatorPage() {
  const { products, loading, error } = useSavingsProducts();
  const [targetAmount, setTargetAmount] = useState('');
  const [monthlyAmount, setMonthlyAmount] = useState('');
  const [termMonths, setTermMonths] = useState(12);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'products' | 'results'>('products');

  const targetAmountNumber = parseNumber(targetAmount);
  const monthlyAmountNumber = parseNumber(monthlyAmount);

  const filteredProducts = products.filter(product => {
    if (monthlyAmountNumber == null) {
      return true;
    }

    const isInRange = monthlyAmountNumber > product.minDeposit && monthlyAmountNumber < product.maxDeposit;

    const isTermMatched = product.termMonths === termMonths;

    return isInRange && isTermMatched;
  });

  const selectedProduct = selectedProductId == null ? null : (products.find(p => p.id === selectedProductId) ?? null);

  const handleClickProduct = (productId: string) => {
    setSelectedProductId(prev => (prev === productId ? null : productId));
  };

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount}
        onChange={e => setTargetAmount(formatNumberInput(e.target.value))}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount}
        onChange={e => setMonthlyAmount(formatNumberInput(e.target.value))}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={termMonths}
        onChange={(value: number) => setTermMonths(value)}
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
          {loading && <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 불러오는 중이에요." />} />}

          {error && !loading && <ListRow contents={<ListRow.Texts type="1RowTypeA" top={error} />} />}

          {!loading && !error && filteredProducts.length === 0 && (
            <ListRow contents={<ListRow.Texts type="1RowTypeA" top="입력하신 조건에 맞는 상품이 없습니다." />} />
          )}

          {!loading && !error && filteredProducts.length > 0 && (
            <SavingsProductList
              products={filteredProducts}
              selectedProductId={selectedProductId}
              onSelect={handleClickProduct}
            />
          )}
        </>
      )}

      {activeTab === 'results' && (
        <CalculationResult
          selectedProduct={selectedProduct}
          targetAmount={targetAmountNumber}
          monthlyAmount={monthlyAmountNumber}
          termMonths={termMonths}
          filteredProducts={filteredProducts}
          selectedProductId={selectedProductId}
        />
      )}
    </>
  );
}
