import { SavingsProduct } from 'pages/types';

const sortProductsByHighestRate = (products: SavingsProduct[]) => {
  const sortedProducts = products.sort((a, b) => b.annualRate - a.annualRate);
  return sortedProducts.slice(0, 2);
};

export default sortProductsByHighestRate;
