import { useState } from 'react';
import { Border, NavigationBar, Spacing, Tab } from 'tosslib';
import { SavingsCalculationResult } from 'features/savings-product/ui/savings-calculation-result';
import { SavingsCalculatorForm } from 'features/savings-product/ui/savings-calculator-form';
import { SavingsProductList } from 'features/savings-product/ui/savings-product-list';

import type { SavingsProduct } from 'entities/savings-product/model';

export function SavingsCalculatorPage() {
  const [targetAmount, setTargetAmount] = useState('');
  const [monthlyAmount, setMonthlyAmount] = useState('');
  const [term, setTerm] = useState(12);
  const [selectedSavingsProduct, setSelectedSavingsProduct] = useState<SavingsProduct | null>(null);
  const [currentTab, setCurrentTab] = useState<'savingsProducts' | 'results'>('savingsProducts');

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <SavingsCalculatorForm
        targetAmount={targetAmount}
        monthlyAmount={monthlyAmount}
        term={term}
        onTargetAmountChange={setTargetAmount}
        onMonthlyAmountChange={setMonthlyAmount}
        onTermChange={setTerm}
      />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => setCurrentTab(value as 'savingsProducts' | 'results')}>
        <Tab.Item value="savingsProducts" selected={currentTab === 'savingsProducts'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={currentTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {currentTab === 'savingsProducts' && (
        <SavingsProductList
          monthlyAmount={Number(monthlyAmount)}
          term={term}
          selectedSavingsProduct={selectedSavingsProduct}
          onSelect={setSelectedSavingsProduct}
        />
      )}

      {currentTab === 'results' && (
        <SavingsCalculationResult
          targetAmount={Number(targetAmount)}
          monthlyAmount={Number(monthlyAmount)}
          term={term}
          selectedSavingsProduct={selectedSavingsProduct}
        />
      )}
    </>
  );
}
