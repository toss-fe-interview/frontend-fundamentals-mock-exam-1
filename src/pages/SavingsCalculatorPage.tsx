import {
  Border,
  NavigationBar,
  SelectBottomSheet,
  Spacing,
  Tab,
  TextField,
} from 'tosslib';
import { ProductList } from '../components/ProductList';
import { CalculationResult } from '../components/CalculationResult';
import { useState, useEffect } from 'react';
import axios from 'axios';

interface Product {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

export function SavingsCalculatorPage() {
  const [tab, setTab] = useState<'products' | 'results'>('products');
  const [period, setPeriod] = useState<6 | 12 | 24>(12);
  const [goalAmount, setGoalAmount] = useState('');
  const [monthlyPayment, setMonthlyPayment] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>();

  // API에서 적금 상품 데이터 가져오기
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5173/api/savings-products');
        setProducts(response.data);
        console.log('적금 상품 데이터:', response.data);
      } catch (error) {
        console.error('API 요청 실패:', error);
      }
    };

    fetchProducts();
  }, []);

  // 숫자에 천 단위 콤마 추가
  const formatNumber = (value: string) => {
    const numbers = value.replace(/[^0-9]/g, '');
    return numbers.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const handleGoalAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGoalAmount(formatNumber(e.target.value));
  };

  const handleMonthlyPaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMonthlyPayment(formatNumber(e.target.value));
  };
  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField label="목표 금액" placeholder="목표 금액을 입력하세요" suffix="원" value={goalAmount} onChange={handleGoalAmountChange} />
      <Spacing size={16} />
      <TextField label="월 납입액" placeholder="희망 월 납입액을 입력하세요" suffix="원" value={monthlyPayment} onChange={handleMonthlyPaymentChange} />
      <Spacing size={16} />
      <SelectBottomSheet label="저축 기간" title="저축 기간을 선택해주세요" value={period} onChange={(value) => setPeriod(value as 6 | 12 | 24)}>
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={(value) => setTab(value as 'products' | 'results')}>
        <Tab.Item value="products" selected={tab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={tab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {tab === 'products' && <ProductList products={products} selectedProductId={selectedProduct} onSelectProduct={setSelectedProduct} />}
      {tab === 'results' && (
        <CalculationResult
          goalAmount={goalAmount}
          monthlyPayment={monthlyPayment}
          period={period}
          selectedProduct={products.find((p) => p.id === selectedProduct)}
          products={products}
        />
      )}
    </>
  );
}
