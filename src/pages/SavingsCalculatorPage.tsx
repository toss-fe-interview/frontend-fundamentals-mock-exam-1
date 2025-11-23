import { useSuspenseQuery } from '@tanstack/react-query';
import { CalculationResult, RecomendSavingsProducts, SavingsCalculator, SavingsProductItem } from 'components';
import { SavingsProduct } from 'models';
import { getSavingsProductsQueryOptions } from 'queries';
import { useState } from 'react';
import { Border, ListRow, Spacing, Tab } from 'tosslib';

const filterProducts = (data: SavingsProduct[], monthlyPayment: number, term: number) =>
  data.filter(({ minMonthlyAmount, maxMonthlyAmount, availableTerms }) => {
    const isTargetAmountValid = monthlyPayment >= minMonthlyAmount && monthlyPayment <= maxMonthlyAmount;
    const isTermValid = term === availableTerms;

    return isTargetAmountValid && isTermValid;
  });

const calculateEarningsAmount = (selectedProduct: SavingsProduct, monthlyPayment: number, term: number) => {
  return monthlyPayment * term * (1 + selectedProduct.annualRate * 0.5);
};

const calculateDifferenceFromTargetAmount = (targetAmount: number, estimatedEarningsAmount: number) => {
  return targetAmount - estimatedEarningsAmount;
};

const calculateRecommendedMonthlyPayment = (targetAmount: number, term: number, selectedProduct: SavingsProduct) => {
  return Math.round(targetAmount / (term * (1 + selectedProduct.annualRate * 0.5)));
};

export function SavingsCalculatorPage() {
  const { data } = useSuspenseQuery(getSavingsProductsQueryOptions());

  const [targetAmount, setTargetAmount] = useState(1000000);
  const [monthlyPayment, setMonthlyPayment] = useState(50000);
  const [term, setTerm] = useState(12);
  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);
  const [selectedTab, setSelectedTab] = useState<string>('products');

  const handleTargetAmount = (value: string) => {
    const number = Number(value.replace(/,/g, ''));
    if (isNaN(number)) {
      return;
    }
    setTargetAmount(number);
  };

  const handleMonthlyPayment = (value: string) => {
    const number = Number(value.replace(/,/g, ''));
    if (isNaN(number)) {
      return;
    }
    setMonthlyPayment(number);
  };

  const handleTerm = (value: number) => {
    setTerm(value);
  };

  const filteredProducts = filterProducts(data, monthlyPayment, term);
  const largestAnnualRateProduct = filteredProducts.sort((a, b) => b.annualRate - a.annualRate);
  const selectProduct = (id: string) => {
    setSelectedProduct(filteredProducts.find(product => product.id === id) ?? null);
  };

  const changeTab = (value: string) => {
    setSelectedTab(value);
  };

  return (
    <>
      <SavingsCalculator
        targetAmount={targetAmount}
        monthlyPayment={monthlyPayment}
        term={term}
        onTargetAmount={handleTargetAmount}
        onMonthlyPayment={handleMonthlyPayment}
        onTerm={handleTerm}
      />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => changeTab(value)}>
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {selectedTab === 'products' &&
        filteredProducts.map(({ id, name, annualRate, minMonthlyAmount, maxMonthlyAmount, availableTerms }) => (
          <SavingsProductItem
            key={id}
            id={id}
            name={name}
            annualRate={annualRate}
            minMonthlyAmount={minMonthlyAmount}
            maxMonthlyAmount={maxMonthlyAmount}
            availableTerms={availableTerms}
            isSelected={selectedProduct?.id === id}
            onClick={() => selectProduct(id)}
          />
        ))}

      {selectedTab === 'results' && !selectedProduct && (
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
      )}

      {selectedTab === 'results' && selectedProduct && (
        <>
          <CalculationResult
            estimatedEarningsAmount={calculateEarningsAmount(selectedProduct, monthlyPayment, term)}
            differenceFromTargetAmount={calculateDifferenceFromTargetAmount(
              targetAmount,
              calculateEarningsAmount(selectedProduct, monthlyPayment, term)
            )}
            recommendedMonthlyPayment={calculateRecommendedMonthlyPayment(targetAmount, term, selectedProduct)}
          />
          <Spacing size={8} />
          <Border height={16} />
          <Spacing size={8} />
          <RecomendSavingsProducts products={largestAnnualRateProduct} selectedProductId={selectedProduct.id} />
        </>
      )}
      <Spacing size={40} />
    </>
  );
}
