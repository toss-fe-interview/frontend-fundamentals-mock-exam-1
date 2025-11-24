import { ProductList } from '../components/ProductList';
import { useSavings } from '../contexts/SavingsContext';

/**
 * 적금 상품 목록 페이지
 *
 * 사용자가 입력한 저축 목표에 맞게 필터링된 상품 목록을 표시하며,
 * 상품 선택/해제 기능을 제공합니다.
 */
export function ProductListPage() {
  const { filteredProducts, selectedProductId, handleSelectProduct } = useSavings();

  return (
    <ProductList
      products={filteredProducts}
      selectedProductId={selectedProductId}
      onSelectProduct={handleSelectProduct}
    />
  );
}
