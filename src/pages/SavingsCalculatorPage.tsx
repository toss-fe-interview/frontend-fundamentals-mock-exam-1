import { useRef, useState } from 'react';
import { Border, NavigationBar, SelectBottomSheet, Spacing, Tab, TextField } from 'tosslib';
import { useSavingsProductsQuery } from 'api/products';
import { formatKoreanWon, parseKoreanWon } from 'utils/format';
import { Product } from 'types/product';
import { CalculationResult } from 'components/features/CalculationResult';
import { ProductList } from 'components/features/ProductList';

export function SavingsCalculatorPage() {
  const { data: products } = useSavingsProductsQuery();

  const goalAmountRef = useRef<HTMLInputElement>(null);
  const monthlyAmountRef = useRef<HTMLInputElement>(null);

  const [goalAmount, setGoalAmount] = useState<string>('');
  const [monthlyAmount, setMonthlyAmount] = useState<string>('');
  const [term, setTerm] = useState<number>(12);

  const [selectedTab, setSelectedTab] = useState<string>('products');
  const [selectedProduct, setSelectedProduct] = useState<Product>();

  const handleTabChange = (value: string) => {
    if (value === 'results' && goalAmount === '') {
      alert('목표 금액을 입력하세요');
      goalAmountRef.current?.focus();
      return;
    } else if (value === 'results' && monthlyAmount === '') {
      alert('희망 월 납입액을 입력하세요');
      monthlyAmountRef.current?.focus();
      return;
    }
    setSelectedTab(value);
  };

  const monthlyAmountNumber = parseKoreanWon(monthlyAmount);

  const filteredProducts = products?.filter(product => {
    const isMonthlyAmountValid =
      monthlyAmountNumber >= product.minMonthlyAmount && monthlyAmountNumber <= product.maxMonthlyAmount;
    const isTermValid = product.availableTerms === term;

    return monthlyAmount === '' || (isMonthlyAmountValid && isTermValid);
  });

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        ref={goalAmountRef}
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={goalAmount}
        onChange={e => {
          setGoalAmount(formatKoreanWon(e.target.value));
        }}
      />

      <Spacing size={16} />
      <TextField
        ref={monthlyAmountRef}
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount}
        onChange={e => setMonthlyAmount(formatKoreanWon(e.target.value))}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={term}
        onChange={value => setTerm(value)}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={handleTabChange}>
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {selectedTab === 'products' && (
        <ProductList
          products={filteredProducts}
          selectedProduct={selectedProduct}
          onSelectProduct={product => setSelectedProduct(product)}
        />
      )}

      {selectedTab === 'results' && (
        <CalculationResult
          filteredProducts={filteredProducts}
          product={selectedProduct}
          onSelectProduct={product => setSelectedProduct(product)}
          goalAmount={parseKoreanWon(goalAmount)}
          monthlyAmount={parseKoreanWon(monthlyAmount)}
          term={term}
        />
      )}
    </>
  );
}
