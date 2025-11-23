import { useSuspenseQuery } from '@tanstack/react-query';
import { SavingsProduct } from 'models';
import { getSavingsProductsQueryOptions } from 'queries';
import { useState } from 'react';

const service = {
  filterProducts: (data: SavingsProduct[], monthlyPayment: number, term: number) =>
    data.filter(({ minMonthlyAmount, maxMonthlyAmount, availableTerms }) => {
      const isTargetAmountValid = monthlyPayment >= minMonthlyAmount && monthlyPayment <= maxMonthlyAmount;
      const isTermValid = term === availableTerms;

      return isTargetAmountValid && isTermValid;
    }),

  getLargestAnnualRateProduct: (products: SavingsProduct[]) => {
    return products.sort((a, b) => b.annualRate - a.annualRate).slice(0, 2);
  },

  calculateEarningsAmount: (annualRate: number, monthlyPayment: number, term: number) => {
    return monthlyPayment * term * (1 + annualRate * 0.5);
  },
  calculateDifferenceFromTargetAmount: (targetAmount: number, estimatedEarningsAmount: number) => {
    return targetAmount - estimatedEarningsAmount;
  },
  calculateRecommendedMonthlyPayment: (targetAmount: number, term: number, annualRate: number) => {
    return Math.round(targetAmount / (term * (1 + annualRate * 0.5)));
  },
};

const useSavingsProducts = () => {
  const { data } = useSuspenseQuery(getSavingsProductsQueryOptions());

  const [targetAmount, setTargetAmount] = useState(0);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [term, setTerm] = useState(0);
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

  const filteredProducts = service.filterProducts(data, monthlyPayment, term);
  const largestAnnualRateProduct = service.getLargestAnnualRateProduct(filteredProducts);

  const selectProduct = (id: string) => {
    setSelectedProduct(filteredProducts.find(product => product.id === id) ?? null);
  };

  const changeTab = (value: string) => {
    setSelectedTab(value);
  };

  return {
    targetAmount,
    monthlyPayment,
    term,
    selectedProduct,
    selectedTab,
    handleTargetAmount,
    handleMonthlyPayment,
    handleTerm,
    filteredProducts,
    largestAnnualRateProduct,
    selectProduct,
    changeTab,
    calculateEarningsAmount: service.calculateEarningsAmount,
    calculateDifferenceFromTargetAmount: service.calculateDifferenceFromTargetAmount,
    calculateRecommendedMonthlyPayment: service.calculateRecommendedMonthlyPayment,
  };
};

export { service as savingsProductsService, useSavingsProducts };
