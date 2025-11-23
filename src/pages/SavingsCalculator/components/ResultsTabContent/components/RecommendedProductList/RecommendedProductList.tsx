import { useSavingsCalculatorContext } from 'pages/SavingsCalculator/contexts/SavingsCalculatorContext';
import { RecommendedProductListItem } from './components';
import { SavingsProduct } from 'pages/SavingsCalculator/types';

import { recommendedProductListStyle } from './RecommendedProductList.styles';

export default function RecommendedProductList() {
  const { recommendedProducts } = useSavingsCalculatorContext();

  return (
    <>
      {recommendedProducts.map((product: SavingsProduct) => {
        return (
          <div key={product.id} css={recommendedProductListStyle}>
            <RecommendedProductListItem product={product} />
          </div>
        );
      })}
    </>
  );
}
