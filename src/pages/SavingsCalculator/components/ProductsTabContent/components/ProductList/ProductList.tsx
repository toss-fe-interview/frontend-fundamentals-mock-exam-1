import { useSavingsCalculatorContext } from 'pages/SavingsCalculator/contexts/SavingsCalculatorContext';
import { EmptyListItem, FailedLoader, Loader, ProductListItem } from './components';
import { SavingsProduct } from 'pages/SavingsCalculator/types';

import { productListItemStyle } from './ProductList.styles';

export default function ProductList() {
  const { filteredProducts, loading, error } = useSavingsCalculatorContext();

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <FailedLoader />;
  }

  if (filteredProducts.length === 0) {
    return <EmptyListItem />;
  }

  return (
    <>
      {filteredProducts.map((product: SavingsProduct) => {
        return (
          <div key={product.id} css={productListItemStyle}>
            <ProductListItem product={product} />
          </div>
        );
      })}
    </>
  );
}
